package it.divinacommedia.dialogo;

import static org.assertj.core.api.Assertions.assertThat;

import java.io.IOException;
import java.util.List;

import it.divinacommedia.contenuti.Libro;
import it.divinacommedia.contenuti.Libro.Versi;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

class LettoreTest {

    static Libro libro;
    static final List<Versi> CANTO5 = List.of(new Versi("inferno", 5, 1, 142));

    @BeforeAll
    static void apri() throws IOException {
        libro = new Libro();
    }

    static List<Lettore.Riga> leggi(String s, String... ammessi) {
        return Lettore.leggi(s, List.of(ammessi), CANTO5, libro, 2);
    }

    @Test
    void separaLeBattuteERaccoglieIRiferimenti() {
        var r = leggi("**DANTE:** Ho pianto [Inferno 5, 139-142].\n\nVIRGILIO: Lo so.\nE non ti rimprovero.", "Dante", "Virgilio");
        assertThat(r).hasSize(2);
        assertThat(r.get(0).testo()).isEqualTo("Ho pianto.");
        assertThat(r.get(0).versi()).containsExactly(new Versi("inferno", 5, 139, 142));
        assertThat(r.get(1).testo()).isEqualTo("Lo so. E non ti rimprovero.");
    }

    @Test
    void scartaIRiferimentiInventatiOMaiForniti() {
        assertThat(leggi("DANTE: Ecco [Inferno 5, 900-903].", "Dante").getFirst().versi()).isEmpty();
        assertThat(leggi("DANTE: Ecco [Inferno 99, 1-3].", "Dante").getFirst().versi()).isEmpty();
        assertThat(leggi("DANTE: Ecco [Paradiso 33, 145].", "Dante").getFirst().versi()).isEmpty();
        assertThat(leggi("DANTE: Ecco [vedi Inferno, canto quinto].", "Dante").getFirst().testo()).isEqualTo("Ecco.");
        assertThat(leggi("DANTE: Uno [Inf. V, 4-6] due [Inferno 5, 7-9] tre [Inferno 5, 10-12].", "Dante").getFirst().versi()).hasSize(2);
        assertThat(leggi("DANTE: Lungo [Inferno 5, 1-60].", "Dante").getFirst().versi()).containsExactly(new Versi("inferno", 5, 1, 9));
    }

    @Test
    void leVirgoletteBasseRestanoSoloSuiVersiVeri() {
        assertThat(leggi("DANTE: Dissi «lasciate ogni paura» e poi «caddi come corpo morto cade».", "Dante").getFirst().testo())
                .isEqualTo("Dissi “lasciate ogni paura” e poi «caddi come corpo morto cade».");
    }

    @Test
    void parlaSoloChiEPresente() {
        assertThat(leggi("BEATRICE: Eccomi.\nDANTE: Dove?", "Dante", "Virgilio")).singleElement().extracting(Lettore.Riga::voce).isEqualTo("Dante");
        assertThat(leggi("Senza nome.", "Virgilio")).singleElement().extracting(Lettore.Riga::voce).isEqualTo("Virgilio");
        assertThat(leggi("Senza nome.", "Dante", "Virgilio")).isEmpty();
        assertThat(leggi("", "Dante")).isEmpty();
    }

    @Test
    void numeriRomani() {
        assertThat(Lettore.romano("XXXIV")).isEqualTo(34);
        assertThat(Lettore.romano("XIX")).isEqualTo(19);
    }
}
