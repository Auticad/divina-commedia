package it.divinacommedia;

import static org.assertj.core.api.Assertions.assertThat;

import java.time.Clock;
import java.time.LocalDate;
import java.time.ZonedDateTime;

import it.divinacommedia.ai.Fornitori;
import it.divinacommedia.config.AppProperties;
import org.junit.jupiter.api.Test;

class FornitoriTest {

    private static Fornitori il(String istante, String provider) {
        var ai = new AppProperties.Ai(provider, LocalDate.of(2027, 1, 8), "a", "", "modello-a", "modello-o", "http://a", "http://o", "", "");
        var t = ZonedDateTime.parse(istante + "[Europe/Rome]");
        return new Fornitori(new AppProperties(ai, new AppProperties.Limits(20), new AppProperties.Bootstrap("admin", "x"),
                new AppProperties.Security(5, 10)), Clock.fixed(t.toInstant(), DivinaCommediaApplication.ROMA));
    }

    @Test
    void anthropicFinoAllOttoGennaioCompreso() {
        assertThat(il("2026-12-28T10:00:00+01:00", "auto").oggi()).isEqualTo(new Fornitori.Scelta("anthropic", "modello-a", true));
        assertThat(il("2027-01-08T23:59:59+01:00", "auto").oggi().nome()).isEqualTo("anthropic");
    }

    @Test
    void openaiDalNoveGennaioOraItaliana() {
        // in UTC è ancora l'8 gennaio: conta l'ora di Roma
        assertThat(il("2027-01-09T00:00:01+01:00", "auto").oggi()).isEqualTo(new Fornitori.Scelta("openai", "modello-o", false));
        assertThat(il("2026-12-28T10:00:00+01:00", "auto").passaggio()).isEqualTo(LocalDate.of(2027, 1, 9));
    }

    @Test
    void laSceltaSiPuoForzare() {
        assertThat(il("2027-02-01T10:00:00+01:00", "anthropic").oggi().nome()).isEqualTo("anthropic");
        assertThat(il("2026-12-28T10:00:00+01:00", "openai").oggi().nome()).isEqualTo("openai");
    }
}
