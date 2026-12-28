package it.divinacommedia;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.List;

import it.divinacommedia.contenuti.Libro;
import it.divinacommedia.contenuti.Libro.Versi;
import org.junit.jupiter.api.Test;

class LibroTest {

    static final Libro LIBRO = nuovo();

    static Libro nuovo() {
        try {
            return new Libro();
        } catch (java.io.IOException e) {
            throw new java.io.UncheckedIOException(e);
        }
    }

    @Test
    void contieneTuttoIlPoema() {
        int versi = 0;
        for (String c : Libro.CANTICHE) {
            for (int k = 1; k <= 34; k++) {
                versi += LIBRO.versiDelCanto(c, k);
            }
        }
        assertThat(versi).isEqualTo(14233);
        assertThat(LIBRO.versiDelCanto("inferno", 35)).isZero();
        assertThat(LIBRO.leggi(new Versi("inferno", 5, 142, 142))).singleElement().asString().contains("caddi come corpo morto");
    }

    @Test
    void riconosceLeCitazioniVere() {
        assertThat(LIBRO.esiste("caddi come corpo morto cade")).isTrue();
        assertThat(LIBRO.esiste("Fatti non foste a viver come bruti")).isTrue();
        assertThat(LIBRO.esiste("lasciate ogni paura")).isFalse();
        assertThat(LIBRO.esiste(" ")).isFalse();
    }

    @Test
    void trovaIPassiELeTappeVicine() {
        var limbo = LIBRO.tappa("limbo").orElseThrow();
        assertThat(LIBRO.cerca("Che cosa dici di Farinata?", limbo, 4)).isNotEmpty()
                .anyMatch(v -> v.cantica().equals("inferno") && v.canto() == 10);
        assertThat(LIBRO.vicine("Perché Ulisse parla di virtute e canoscenza?", "limbo", 3)).anyMatch(t -> t.canti().contains(26));
        assertThat(LIBRO.cerca("e di che", limbo, 4)).isEmpty();
        assertThat(LIBRO.vicine("", "limbo", 3)).isEmpty();
    }

    @Test
    void lIndiceTrovaChiIlPoemaNonNomina() {
        assertThat(LIBRO.indice()).hasSize(100);
        LIBRO.indice().forEach(k -> k.voci().forEach(v -> assertThat(v.a()).as(v.nome()).isBetween(v.da(), LIBRO.versiDelCanto(k.cantica(), k.canto()))));
        assertThat(LIBRO.voci("Dove si parla di Paolo, l'amante di Francesca?", 6).getFirst().canto()).satisfies(k -> {
            assertThat(k.cantica()).isEqualTo("inferno");
            assertThat(k.canto()).isEqualTo(5);
        });
        assertThat(LIBRO.voci("Chi è la Pia?", 3).getFirst().voce().nome()).startsWith("Pia");
        assertThat(LIBRO.voci("e poi?", 6)).isEmpty();
    }

    @Test
    void sonoPresentiDanteELaGuida() {
        assertThat(LIBRO.tappa("limbo").orElseThrow().presenti()).isEqualTo(List.of("Dante", "Virgilio"));
        assertThat(LIBRO.tappa("luna").orElseThrow().presenti()).isEqualTo(List.of("Dante", "Beatrice"));
    }
}
