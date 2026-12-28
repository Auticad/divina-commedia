package it.divinacommedia.ai;

import java.time.Clock;
import java.time.LocalDate;

import it.divinacommedia.config.AppProperties;
import org.springframework.stereotype.Service;

/** Dice chi risponde oggi. Il passaggio da Anthropic a OpenAI avviene da solo alla data configurata. */
@Service
public class Fornitori {

    public record Scelta(String nome, String modello, boolean chiavePresente) {
    }

    private final AppProperties.Ai ai;
    private final Clock clock;

    public Fornitori(AppProperties props, Clock clock) {
        this.ai = props.ai();
        this.clock = clock;
    }

    public Scelta oggi() {
        boolean anthropic = switch (ai.provider()) {
            case "anthropic" -> true;
            case "openai" -> false;
            default -> !LocalDate.now(clock).isAfter(ai.anthropicUntil());
        };
        return anthropic ? new Scelta("anthropic", ai.anthropicModel(), presente(ai.anthropicApiKey()))
                : new Scelta("openai", ai.openaiModel(), presente(ai.openaiApiKey()));
    }

    public LocalDate passaggio() {
        return ai.anthropicUntil().plusDays(1);
    }

    public boolean chiaveOpenai() {
        return presente(ai.openaiApiKey());
    }

    private static boolean presente(String chiave) {
        return chiave != null && !chiave.isBlank();
    }
}
