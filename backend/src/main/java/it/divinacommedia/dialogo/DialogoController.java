package it.divinacommedia.dialogo;

import java.util.List;

import it.divinacommedia.ai.Fornitori;
import it.divinacommedia.ai.Tetto;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DialogoController {

    /** Quante chiamate restano oggi e chi risponde. */
    public record Conto(int usate, int tetto, String fornitore, boolean chiavePresente) {
    }

    public record Risposta(Dialoghi.Dialogo dialogo, Conto conto) {
    }

    public record Pagina(List<Dialoghi.Dialogo> salvati, Conto conto) {
    }

    private final Dialoghi dialoghi;
    private final Tetto tetto;
    private final Fornitori fornitori;

    public DialogoController(Dialoghi dialoghi, Tetto tetto, Fornitori fornitori) {
        this.dialoghi = dialoghi;
        this.tetto = tetto;
        this.fornitori = fornitori;
    }

    @GetMapping("/api/dialoghi")
    public Pagina salvati(@RequestParam String tappa) {
        return new Pagina(dialoghi.salvati(tappa), conto());
    }

    @PostMapping("/api/dialoghi")
    public Risposta rispondi(@RequestBody Dialoghi.Richiesta r) {
        var d = dialoghi.rispondi(r);
        return new Risposta(d, conto());
    }

    @DeleteMapping("/api/dialoghi/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void elimina(@PathVariable long id) {
        dialoghi.elimina(id);
    }

    private Conto conto() {
        var f = fornitori.oggi();
        return new Conto(tetto.oggi(), tetto.massimo(), f.nome(), f.chiavePresente());
    }
}
