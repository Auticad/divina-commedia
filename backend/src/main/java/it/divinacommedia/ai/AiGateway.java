package it.divinacommedia.ai;

import java.io.IOException;
import java.net.ConnectException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpConnectTimeoutException;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import it.divinacommedia.common.ApiException;
import it.divinacommedia.config.AppProperties;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.json.JsonMapper;

/**
 * Unico punto da cui partono le chiamate a pagamento: prenota il posto nel tetto, chiama una volta sola, registra i token.
 * Nessun nuovo tentativo automatico: il conteggio deve corrispondere alle chiamate vere. Le chiavi non finiscono nei log.
 */
@Service
public class AiGateway {

    private static final Logger log = LoggerFactory.getLogger(AiGateway.class);

    /** role: user oppure assistant. */
    public record Msg(String role, String text) {
    }

    public record Esito(String testo, Fornitori.Scelta con) {
    }

    private final AppProperties.Ai ai;
    private final Fornitori fornitori;
    private final Tetto tetto;
    private final JsonMapper json = JsonMapper.builder().build();
    private final HttpClient http = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(15)).build();

    public AiGateway(AppProperties props, Fornitori fornitori, Tetto tetto) {
        this.ai = props.ai();
        this.fornitori = fornitori;
        this.tetto = tetto;
    }

    public Esito chiedi(String scopo, String sistema, List<Msg> messaggi, int maxUscita) {
        Fornitori.Scelta con = fornitori.oggi();
        String nome = nome(con);
        if (!con.chiavePresente()) {
            throw new ApiException(HttpStatus.SERVICE_UNAVAILABLE, "Manca la chiave " + nome + ": aggiungila nella cartella secrets e riavvia.");
        }
        boolean anthropic = con.nome().equals("anthropic");
        HttpRequest req = anthropic ? anthropic(con.modello(), sistema, messaggi, maxUscita) : openai(con.modello(), sistema, messaggi, maxUscita);
        long posto = tetto.prenota(scopo, con);
        try {
            HttpResponse<String> r = http.send(req, HttpResponse.BodyHandlers.ofString(StandardCharsets.UTF_8));
            if (r.statusCode() != 200) {
                tetto.annulla(posto);       // rifiutata: nessun testo prodotto, nessun costo
                throw rifiutata(nome, r.statusCode(), r.body());
            }
            JsonNode n = json.readTree(r.body());
            JsonNode u = n.path("usage");
            tetto.chiudi(posto, u.path(anthropic ? "input_tokens" : "prompt_tokens").asInt(0), u.path(anthropic ? "output_tokens" : "completion_tokens").asInt(0));
            return new Esito(anthropic ? testoAnthropic(n) : n.path("choices").path(0).path("message").path("content").asString(""), con);
        } catch (ConnectException | HttpConnectTimeoutException e) {
            tetto.annulla(posto);           // mai arrivata al fornitore
            throw muto(nome);
        } catch (IOException e) {
            log.warn("Chiamata a {} interrotta: {}", nome, e.toString());
            throw muto(nome);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw muto(nome);
        }
    }

    private static String testoAnthropic(JsonNode n) {
        StringBuilder sb = new StringBuilder();
        for (JsonNode b : n.path("content")) {
            if (b.path("type").asString("").equals("text")) {
                sb.append(b.path("text").asString(""));
            }
        }
        return sb.toString();
    }

    private HttpRequest anthropic(String modello, String sistema, List<Msg> messaggi, int maxUscita) {
        Map<String, Object> corpo = new LinkedHashMap<>();
        corpo.put("model", modello);
        corpo.put("max_tokens", maxUscita);
        corpo.put("system", sistema);
        corpo.put("messages", messaggi.stream().map(m -> Map.of("role", m.role(), "content", m.text())).toList());
        if ("disabled".equals(ai.anthropicThinking())) {
            corpo.put("thinking", Map.of("type", "disabled"));
        }
        return post(ai.anthropicBaseUrl() + "/v1/messages", corpo).header("x-api-key", ai.anthropicApiKey()).header("anthropic-version", "2023-06-01").build();
    }

    private HttpRequest openai(String modello, String sistema, List<Msg> messaggi, int maxUscita) {
        List<Object> lista = new ArrayList<>();
        lista.add(Map.of("role", "system", "content", sistema));
        messaggi.forEach(m -> lista.add(Map.of("role", m.role(), "content", m.text())));
        Map<String, Object> corpo = new LinkedHashMap<>();
        corpo.put("model", modello);
        corpo.put("max_completion_tokens", maxUscita);
        if (ai.openaiReasoningEffort() != null && !ai.openaiReasoningEffort().isBlank()) {
            corpo.put("reasoning_effort", ai.openaiReasoningEffort());
        }
        corpo.put("messages", lista);
        return post(ai.openaiBaseUrl() + "/v1/chat/completions", corpo).header("Authorization", "Bearer " + ai.openaiApiKey()).build();
    }

    private HttpRequest.Builder post(String url, Object corpo) {
        return HttpRequest.newBuilder(URI.create(url)).timeout(Duration.ofSeconds(90)).header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(json.writeValueAsString(corpo), StandardCharsets.UTF_8));
    }

    private static String nome(Fornitori.Scelta s) {
        return s.nome().equals("openai") ? "OpenAI" : "Anthropic";
    }

    private static ApiException rifiutata(String nome, int stato, String dettaglio) {
        log.warn("{} ha risposto {}: {}", nome, stato, dettaglio.length() > 400 ? dettaglio.substring(0, 400) : dettaglio);
        return new ApiException(HttpStatus.BAD_GATEWAY, switch (stato) {
            case 401, 403 -> nome + " rifiuta la chiave: controlla il file in secrets e riavvia.";
            case 404 -> nome + " non trova il modello configurato.";
            case 429 -> nome + " segnala troppe richieste o credito esaurito. Riprova più tardi o controlla il credito.";
            default -> nome + " non ha accettato la richiesta (errore " + stato + "). Riprova tra poco.";
        });
    }

    private static ApiException muto(String nome) {
        return new ApiException(HttpStatus.BAD_GATEWAY, nome + " non risponde. Controlla la connessione e riprova.");
    }
}
