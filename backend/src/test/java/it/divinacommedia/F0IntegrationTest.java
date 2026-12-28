package it.divinacommedia;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.net.CookieManager;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.concurrent.Callable;
import java.util.concurrent.Executors;
import java.util.stream.IntStream;

import it.divinacommedia.ai.Fornitori;
import it.divinacommedia.ai.Tetto;
import it.divinacommedia.common.ApiException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.json.JsonMapper;

/** Prove su HTTP reale con PostgreSQL e pgvector: accesso, CSRF, blocco dei tentativi, stato e tetto giornaliero. */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = {
        "app.bootstrap.admin-password=prova-admin-123", "app.ai.provider=anthropic", "app.ai.anthropic-api-key=chiave-segreta-di-prova",
        "app.ai.openai-api-key=", "app.limits.daily-max-calls=20"})
class F0IntegrationTest {

    @DynamicPropertySource
    static void database(DynamicPropertyRegistry r) {
        TestDatabase.register(r);
    }

    static final JsonMapper JSON = JsonMapper.builder().build();
    static final Fornitori.Scelta CON = new Fornitori.Scelta("anthropic", "prova", true);

    @LocalServerPort
    int port;
    @Autowired
    JdbcClient jdbc;
    @Autowired
    Tetto tetto;

    final CookieManager cookies = new CookieManager();
    final HttpClient http = HttpClient.newBuilder().cookieHandler(cookies).build();

    @BeforeEach
    void vuota() {
        jdbc.sql("DELETE FROM ai_call").update();
    }

    HttpResponse<String> get(String path) throws Exception {
        return http.send(HttpRequest.newBuilder(uri(path)).build(), HttpResponse.BodyHandlers.ofString());
    }

    HttpResponse<String> post(String path, String form, boolean csrf) throws Exception {
        var b = HttpRequest.newBuilder(uri(path)).header("Content-Type", "application/x-www-form-urlencoded")
                .POST(HttpRequest.BodyPublishers.ofString(form));
        if (csrf) {
            get("/api/auth/me");
            cookies.getCookieStore().getCookies().stream().filter(c -> c.getName().equals("XSRF-TOKEN")).findFirst()
                    .ifPresent(c -> b.header("X-XSRF-TOKEN", c.getValue()));
        }
        return http.send(b.build(), HttpResponse.BodyHandlers.ofString());
    }

    URI uri(String path) {
        return URI.create("http://localhost:" + port + path);
    }

    void login() throws Exception {
        assertThat(post("/api/auth/login", "username=admin&password=prova-admin-123", true).statusCode()).isEqualTo(200);
    }

    @Test
    void senzaAccessoSoloLaSalute() throws Exception {
        assertThat(get("/api/stato").statusCode()).isEqualTo(401);
        assertThat(get("/actuator/health").statusCode()).isEqualTo(200);
        assertThat(get("/actuator/env").statusCode()).isIn(401, 403, 404);
    }

    @Test
    void accessoSenzaTokenCsrfRifiutato() throws Exception {
        assertThat(post("/api/auth/login", "username=admin&password=prova-admin-123", false).statusCode()).isIn(401, 403);
        assertThat(get("/api/stato").statusCode()).isEqualTo(401);
    }

    @Test
    void loStatoNonRivelaLeChiavi() throws Exception {
        login();
        String corpo = get("/api/stato").body();
        assertThat(corpo).doesNotContain("chiave-segreta-di-prova");
        JsonNode s = JSON.readTree(corpo);
        assertThat(s.get("pgvector").asString()).isNotBlank();
        assertThat(s.get("fornitore").asString()).isEqualTo("anthropic");
        assertThat(s.get("chiavePresente").asBoolean()).isTrue();
        assertThat(s.get("chiaveOpenai").asBoolean()).isFalse();
        assertThat(s.get("passaggioOpenai").asString()).isEqualTo("2027-01-09");
        assertThat(s.get("tettoGiorno").asInt()).isEqualTo(20);
    }

    @Test
    void passwordSalvataComeHash() {
        assertThat(jdbc.sql("SELECT password_hash FROM app_user WHERE username = 'admin'").query(String.class).single())
                .startsWith("{bcrypt}").doesNotContain("prova-admin-123");
    }

    @Test
    void dopoCinqueErroriLAccessoSiBlocca() throws Exception {
        for (int i = 0; i < 5; i++) {
            assertThat(post("/api/auth/login", "username=estraneo&password=x", true).statusCode()).isEqualTo(401);
        }
        assertThat(post("/api/auth/login", "username=estraneo&password=x", true).statusCode()).isEqualTo(429);
    }

    @Test
    void uscitaChiudeLaSessione() throws Exception {
        login();
        assertThat(post("/api/auth/logout", "", true).statusCode()).isEqualTo(204);
        assertThat(get("/api/stato").statusCode()).isEqualTo(401);
    }

    @Test
    void laVentunesimaChiamataNonParte() {
        for (int i = 0; i < 20; i++) {
            tetto.prenota("PROVA", CON);
        }
        assertThatThrownBy(() -> tetto.prenota("PROVA", CON)).isInstanceOf(ApiException.class).hasMessageContaining("20 chiamate");
        assertThat(tetto.oggi()).isEqualTo(20);
    }

    @Test
    void ilTettoReggeConRichiesteContemporanee() throws Exception {
        Callable<Boolean> prova = () -> {
            try {
                tetto.prenota("PROVA", CON);
                return true;
            } catch (ApiException e) {
                return false;
            }
        };
        int passate = 0;
        try (var pool = Executors.newFixedThreadPool(8)) {
            for (var f : pool.invokeAll(IntStream.range(0, 40).mapToObj(i -> prova).toList())) {
                passate += f.get() ? 1 : 0;
            }
        }
        assertThat(passate).isEqualTo(20);
    }

    @Test
    void leChiamateDiIeriNonContanoELeAnnullateLiberanoIlPosto() {
        long id = tetto.prenota("PROVA", CON);
        jdbc.sql("UPDATE ai_call SET created_at = now() - interval '25 hours' WHERE id = ?").param(id).update();
        assertThat(tetto.oggi()).isZero();
        long altra = tetto.prenota("PROVA", CON);
        tetto.chiudi(altra, 10, 20);
        assertThat(tetto.oggi()).isEqualTo(1);
        tetto.annulla(altra);
        assertThat(tetto.oggi()).isZero();
    }
}
