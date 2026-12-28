package it.divinacommedia.ai;

import java.time.Clock;
import java.time.LocalDate;
import java.time.OffsetDateTime;

import it.divinacommedia.common.ApiException;
import it.divinacommedia.config.AppProperties;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Tetto giornaliero delle chiamate ai modelli. Il posto si prenota PRIMA di chiamare: il limite vale anche
 * con due richieste nello stesso istante. Conta le chiamate vere, non le domande.
 */
@Service
public class Tetto {

    private static final int LUCCHETTO = 1321;

    private final JdbcClient jdbc;
    private final int massimo;
    private final Clock clock;

    public Tetto(JdbcClient jdbc, AppProperties props, Clock clock) {
        this.jdbc = jdbc;
        this.massimo = props.limits().dailyMaxCalls();
        this.clock = clock;
    }

    @Transactional
    public long prenota(String scopo, Fornitori.Scelta con) {
        jdbc.sql("SELECT pg_advisory_xact_lock(?)").param(LUCCHETTO).query((rs, n) -> 0).single();
        if (oggi() >= massimo) {
            throw ApiException.tooMany("Hai usato le " + massimo + " chiamate di oggi. Mappa, canti e dialoghi già scritti restano disponibili.");
        }
        return jdbc.sql("INSERT INTO ai_call (purpose, provider, model, created_at) VALUES (?, ?, ?, ?) RETURNING id")
                .params(scopo, con.nome(), con.modello(), OffsetDateTime.now(clock)).query(Long.class).single();
    }

    /** Chiamata riuscita: si registrano i token. */
    public void chiudi(long id, int ingresso, int uscita) {
        jdbc.sql("UPDATE ai_call SET input_tokens = ?, output_tokens = ? WHERE id = ?").params(ingresso, uscita, id).update();
    }

    /** Chiamata mai arrivata al fornitore: il posto torna libero. */
    public void annulla(long id) {
        jdbc.sql("DELETE FROM ai_call WHERE id = ?").param(id).update();
    }

    public int oggi() {
        OffsetDateTime mezzanotte = LocalDate.now(clock).atStartOfDay(clock.getZone()).toOffsetDateTime();
        return jdbc.sql("SELECT count(*) FROM ai_call WHERE created_at >= ?").param(mezzanotte).query(Integer.class).single();
    }

    public int massimo() {
        return massimo;
    }
}
