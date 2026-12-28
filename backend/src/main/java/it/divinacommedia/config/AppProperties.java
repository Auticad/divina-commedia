package it.divinacommedia.config;

import java.time.LocalDate;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.validation.annotation.Validated;

@ConfigurationProperties(prefix = "app")
@Validated
public record AppProperties(@NotNull Ai ai, @NotNull Limits limits, @NotNull Bootstrap bootstrap, @NotNull Security security) {

    /**
     * provider: auto usa Anthropic fino ad anthropicUntil compreso, poi OpenAI; gli altri due valori forzano la scelta.
     * Le chiavi restano nel backend: l'interfaccia sa solo se ci sono.
     */
    public record Ai(@Pattern(regexp = "auto|anthropic|openai") String provider, @NotNull LocalDate anthropicUntil,
                     String anthropicApiKey, String openaiApiKey, @NotBlank String anthropicModel, @NotBlank String openaiModel,
                     @NotBlank String anthropicBaseUrl, @NotBlank String openaiBaseUrl, String anthropicThinking,
                     String openaiReasoningEffort) {

        @Override
        public String toString() {
            return "Ai[provider=" + provider + ", chiavi nascoste]";
        }
    }

    public record Limits(@Min(0) int dailyMaxCalls) {
    }

    public record Bootstrap(String adminUsername, String adminPassword) {

        @Override
        public String toString() {
            return "Bootstrap[adminUsername=" + adminUsername + ", password nascosta]";
        }
    }

    public record Security(int loginMaxAttempts, int loginWindowMinutes) {
    }
}
