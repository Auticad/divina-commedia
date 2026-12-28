package it.divinacommedia;

import java.time.Clock;
import java.time.ZoneId;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
@ConfigurationPropertiesScan
public class DivinaCommediaApplication {

    public static final ZoneId ROMA = ZoneId.of("Europe/Rome");

    public static void main(String[] args) {
        SpringApplication.run(DivinaCommediaApplication.class, args);
    }

    /** L'ora italiana decide il cambio di fornitore e l'inizio del giorno, qualunque sia l'ora del contenitore. */
    @Bean
    Clock clock() {
        return Clock.system(ROMA);
    }
}
