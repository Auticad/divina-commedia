package it.divinacommedia.stato;

import java.time.LocalDate;

import it.divinacommedia.ai.Fornitori;
import it.divinacommedia.ai.Tetto;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

/** Stato dell'installazione. Non restituisce mai il valore delle chiavi. */
@RestController
public class StatoController {

    public record Stato(String postgres, String pgvector, String fornitore, String modello, boolean chiavePresente,
                        LocalDate passaggioOpenai, boolean chiaveOpenai, int chiamateOggi, int tettoGiorno) {
    }

    private final JdbcClient jdbc;
    private final Fornitori fornitori;
    private final Tetto tetto;

    public StatoController(JdbcClient jdbc, Fornitori fornitori, Tetto tetto) {
        this.jdbc = jdbc;
        this.fornitori = fornitori;
        this.tetto = tetto;
    }

    @GetMapping("/api/stato")
    public Stato stato() {
        String postgres = jdbc.sql("SELECT current_setting('server_version')").query(String.class).single();
        String pgvector = jdbc.sql("SELECT extversion FROM pg_extension WHERE extname = 'vector'").query(String.class).single();
        var oggi = fornitori.oggi();
        return new Stato(postgres, pgvector, oggi.nome(), oggi.modello(), oggi.chiavePresente(), fornitori.passaggio(),
                fornitori.chiaveOpenai(), tetto.oggi(), tetto.massimo());
    }
}
