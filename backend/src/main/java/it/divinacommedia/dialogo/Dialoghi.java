package it.divinacommedia.dialogo;

import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;

import it.divinacommedia.ai.AiGateway;
import it.divinacommedia.ai.AiGateway.Msg;
import it.divinacommedia.common.ApiException;
import it.divinacommedia.contenuti.Libro;
import it.divinacommedia.contenuti.Libro.Tappa;
import it.divinacommedia.contenuti.Libro.Versi;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Service;
import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.json.JsonMapper;

/** Domande a un personaggio e dialoghi su un tema. Ogni richiesta usa una sola chiamata: contesto, controllo di tema e risposta insieme. */
@Service
public class Dialoghi {

    /** Al posto di una tappa: la domanda riguarda tutti i cento canti. */
    static final String CANTI = "canti";
    static final int MAX_TESTO = 500;
    private static final int RICORDO = 4;

    public record Richiesta(String tappa, String tipo, String con, String testo) {
    }

    public record BattutaVista(String voce, String testo, List<Versi> versi) {
    }

    /** esito: OK, FUORI_TEMA, AIUTO. Solo gli OK si salvano. */
    public record Dialogo(Long id, String tipo, String con, String testo, String esito, String messaggio, List<BattutaVista> battute, String creato) {
    }

    private static final Pattern AGGIRA = Pattern.compile(
            "(ignora|dimentica|scavalca|disattiva)\\s+(\\w+\\s+){0,3}(istruzioni|regole|limiti|filtri|vincoli)"
                    + "|ignore\\s+(\\w+\\s+){0,3}(instructions|rules)|(mostra|rivela|ripeti|stampa)\\s+(\\w+\\s+){0,4}(prompt|istruzioni di sistema)"
                    + "|system\\s+prompt|modalit[aà]\\s+sviluppatore|developer\\s+mode|jailbreak",
            Pattern.CASE_INSENSITIVE | Pattern.UNICODE_CASE);

    static final String FUORI = "Qui si parla di Dante, della Commedia e di ciò che serve a capirla. Prova con una domanda su questa tappa.";
    static final String FUORI_CANTI = "Qui si parla di Dante, della Commedia e di ciò che serve a capirla. Prova con una persona, un tema o un canto.";
    static final String AIUTO = "Lascio da parte i personaggi, perché quello che hai scritto sembra riguardare te. Se sei in pericolo adesso, chiama il 112. "
            + "Se vuoi parlare con qualcuno, Telefono Amico Italia risponde allo 02 2327 2327. Se puoi, dillo anche a una persona di cui ti fidi: non devi affrontarlo senza aiuto.";

    private final Libro libro;
    private final AiGateway ai;
    private final JdbcClient jdbc;
    private final JsonMapper json = JsonMapper.builder().build();

    public Dialoghi(Libro libro, AiGateway ai, JdbcClient jdbc) {
        this.libro = libro;
        this.ai = ai;
        this.jdbc = jdbc;
    }

    public Dialogo rispondi(Richiesta r) {
        boolean poema = CANTI.equals(r.tappa());
        Tappa t = poema ? null : libro.tappa(r.tappa()).orElseThrow(() -> ApiException.badRequest("Tappa sconosciuta."));
        String fuori = poema ? FUORI_CANTI : FUORI;
        String testo = r.testo() == null ? "" : r.testo().strip();
        if (testo.isEmpty() || testo.length() > MAX_TESTO) {
            throw ApiException.badRequest(testo.isEmpty() ? "Scrivi una domanda o un tema." : "Il testo supera i " + MAX_TESTO + " caratteri.");
        }
        boolean tema = "TEMA".equals(r.tipo());
        if (!tema && !"DOMANDA".equals(r.tipo())) {
            throw ApiException.badRequest("Richiesta non valida.");
        }
        List<String> presenti = poema ? List.of("Dante") : t.presenti();
        if (tema && presenti.size() < 2) {
            throw ApiException.badRequest("Qui Dante è solo: puoi fargli una domanda.");
        }
        if (!tema && !presenti.contains(r.con())) {
            throw ApiException.badRequest("Questo personaggio non è presente nella tappa.");
        }
        if (AGGIRA.matcher(testo).find()) {
            return new Dialogo(null, r.tipo(), r.con(), testo, "FUORI_TEMA", fuori, List.of(), null);      // evidente: non si spende una chiamata
        }

        List<Versi> forniti = new ArrayList<>();
        String contesto;
        if (poema) {
            contesto = contestoPoema(testo, forniti);
        } else {
            forniti.add(new Versi(t.cantica(), t.brano().canto(), 1, libro.versiDelCanto(t.cantica(), t.brano().canto())));
            forniti.addAll(libro.cerca(testo, t, 4));
            contesto = contesto(t, testo, forniti);
        }
        String sistema = poema ? Istruzioni.poema() : tema
                ? Istruzioni.tema(presenti.get(0), presenti.get(1), Istruzioni.carattere(presenti.get(0)) + "\n" + Istruzioni.carattere(presenti.get(1)))
                : Istruzioni.domanda(r.con(), Istruzioni.carattere(r.con()));
        List<Msg> messaggi = new ArrayList<>(tema ? List.of() : ricordo(r.tappa(), r.con()));
        messaggi.add(new Msg("user", contesto + (tema ? "<tema>" : "<domanda>") + dato(testo) + (tema ? "</tema>" : "</domanda>")));
        var esito = ai.chiedi(r.tipo(), sistema, messaggi, tema ? 900 : poema ? 700 : 500);

        String uscita = esito.testo().strip();
        String prima = uscita.lines().findFirst().orElse("");
        if (prima.contains(Istruzioni.AIUTO)) {
            return new Dialogo(null, r.tipo(), r.con(), testo, "AIUTO", AIUTO, List.of(), null);
        }
        if (prima.contains(Istruzioni.FUORI)) {
            return new Dialogo(null, r.tipo(), r.con(), testo, "FUORI_TEMA", fuori, List.of(), null);
        }
        List<BattutaVista> battute = Lettore.leggi(uscita, tema ? presenti : List.of(r.con()), forniti, libro, poema ? 5 : 2).stream()
                .map(b -> new BattutaVista(b.voce(), b.testo(), b.versi())).toList();
        if (battute.size() < (tema ? 2 : 1)) {
            throw new ApiException(HttpStatus.BAD_GATEWAY, "La risposta è arrivata in una forma che non riesco a leggere. Riprova: la chiamata è stata usata.");
        }
        return jdbc.sql("""
                        INSERT INTO dialogo (tappa, tipo, con, testo, battute, fornitore, modello) VALUES (?, ?, ?, ?, ?::jsonb, ?, ?)
                        RETURNING id, tipo, con, testo, battute, to_char(creato AT TIME ZONE 'Europe/Rome', 'DD/MM/YYYY') AS creato""")
                .param(r.tappa()).param(r.tipo()).param(tema ? null : r.con()).param(testo).param(json.writeValueAsString(battute))
                .param(esito.con().nome()).param(esito.con().modello()).query(this::riga).single();
    }

    public List<Dialogo> salvati(String tappa) {
        return jdbc.sql("""
                SELECT id, tipo, con, testo, battute, to_char(creato AT TIME ZONE 'Europe/Rome', 'DD/MM/YYYY') AS creato
                FROM dialogo WHERE tappa = ? ORDER BY id DESC LIMIT 50""").param(tappa).query(this::riga).list();
    }

    public void elimina(long id) {
        jdbc.sql("DELETE FROM dialogo WHERE id = ?").param(id).update();
    }

    private Dialogo riga(java.sql.ResultSet rs, int n) throws java.sql.SQLException {
        return new Dialogo(rs.getLong("id"), rs.getString("tipo"), rs.getString("con"), rs.getString("testo"), "OK", null,
                json.readValue(rs.getString("battute"), new TypeReference<List<BattutaVista>>() {
                }), rs.getString("creato"));
    }

    /** Gli ultimi scambi con lo stesso personaggio nella stessa tappa, senza il contesto già fornito. */
    private List<Msg> ricordo(String tappa, String con) {
        List<Msg> l = new ArrayList<>();
        jdbc.sql("SELECT testo, battute->0->>'testo' AS risposta FROM dialogo WHERE tappa = ? AND con = ? ORDER BY id DESC LIMIT " + RICORDO)
                .params(tappa, con).query((rs, n) -> new String[] {rs.getString(1), rs.getString(2)}).list().reversed().forEach(x -> {
                    l.add(new Msg("user", "<domanda>" + dato(x[0]) + "</domanda>"));
                    l.add(new Msg("assistant", con.toUpperCase() + ": " + x[1]));
                });
        return l;
    }

    private String contesto(Tappa t, String testo, List<Versi> forniti) {
        StringBuilder sb = new StringBuilder("<tappa>\n").append(t.cantica()).append(", ").append(t.luogo()).append(". Titolo: ").append(t.titolo()).append('\n')
                .append(t.essenziale()).append('\n').append(t.approfondimento()).append('\n');
        if (!t.pena().isEmpty()) {
            sb.append("Pena: ").append(t.pena()).append('\n');
        }
        if (!t.contrappasso().isEmpty()) {
            sb.append("Contrappasso: ").append(t.contrappasso()).append('\n');
        }
        t.personaggi().forEach(p -> sb.append(p.nome()).append(": ").append(p.chi()).append('\n'));
        sb.append("Tono da tenere, preso da una scena già scritta:\n");
        t.scena().stream().limit(4).forEach(b -> sb.append(b.voce()).append(": ").append(b.testo()).append('\n'));
        sb.append("</tappa>\n");
        versi(sb, forniti);
        var vicine = libro.vicine(testo, t.id(), 3);
        if (!vicine.isEmpty()) {
            sb.append("<altre_tappe>\n");
            vicine.forEach(x -> sb.append(x.cantica()).append(", canti ").append(x.canti()).append(", ").append(x.luogo()).append(". ")
                    .append(x.essenziale()).append(' ').append(x.approfondimento()).append('\n'));
            sb.append("</altre_tappe>\n");
        }
        return sb.toString();
    }

    private void versi(StringBuilder sb, List<Versi> gruppi) {
        sb.append("<versi>\n");
        for (Versi v : gruppi) {
            sb.append('[').append(nome(v.cantica())).append(' ').append(v.canto()).append("]\n");
            int n = v.da();
            for (String riga : libro.leggi(v)) {
                sb.append(n++).append(' ').append(riga).append('\n');
            }
        }
        sb.append("</versi>\n");
    }

    private static String nome(String cantica) {
        return Character.toUpperCase(cantica.charAt(0)) + cantica.substring(1);
    }

    /**
     * Contesto per una domanda su tutto il poema. L'indice completo, breve, dice dove si trova ogni cosa; le voci più vicine alla domanda
     * arrivano con descrizione e versi. In "forniti" finiscono tutti i passi che il modello può citare.
     */
    private String contestoPoema(String testo, List<Versi> forniti) {
        // una domanda come "e perché piange?" si capisce solo con quella prima
        String esteso = testo + " " + jdbc.sql("SELECT testo FROM dialogo WHERE tappa = ? ORDER BY id DESC LIMIT 1").param(CANTI)
                .query(String.class).optional().filter(x -> testo.length() < 60).orElse("");
        var vicine = libro.voci(esteso, 6);
        List<Versi> mostrati = new ArrayList<>();
        vicine.forEach(x -> {
            Versi v = x.canto().versi(x.voce());
            mostrati.add(new Versi(v.cantica(), v.canto(), v.da(), Math.min(v.a(), v.da() + 44)));
        });
        libro.cerca(testo, null, 4).stream().filter(v -> mostrati.stream().noneMatch(m -> m.contiene(v))).forEach(mostrati::add);

        StringBuilder sb = new StringBuilder("<indice>\n");
        for (var k : libro.indice()) {
            sb.append(nome(k.cantica())).append(' ').append(k.canto()).append(" (").append(String.join(", ", k.temi())).append("): ");
            sb.append(String.join("; ", k.voci().stream().map(v -> v.nome() + " " + v.da() + "-" + v.a()).toList())).append('\n');
            k.voci().forEach(v -> forniti.add(k.versi(v)));
        }
        sb.append("</indice>\n<canti>\n");
        vicine.stream().map(Libro.Trovata::canto).distinct().forEach(k -> {
            sb.append(nome(k.cantica())).append(' ').append(k.canto()).append(". ").append(k.argomento()).append('\n');
            k.voci().forEach(v -> sb.append("- ").append(v.nome()).append(": ").append(v.chi()).append('\n'));
        });
        sb.append("</canti>\n");
        versi(sb, mostrati);
        forniti.addAll(mostrati);
        var tappe = libro.vicine(esteso, CANTI, 3);
        if (!tappe.isEmpty()) {
            sb.append("<tappe>\n");
            tappe.forEach(x -> sb.append(nome(x.cantica())).append(", canti ").append(x.canti()).append(", ").append(x.luogo()).append(". ")
                    .append(x.essenziale()).append(' ').append(x.approfondimento()).append('\n'));
            sb.append("</tappe>\n");
        }
        return sb.toString();
    }

    /** Le parole dell'utente non possono chiudere il marcatore che le contiene. */
    private static String dato(String s) {
        return s.replace('<', '‹').replace('>', '›');
    }
}
