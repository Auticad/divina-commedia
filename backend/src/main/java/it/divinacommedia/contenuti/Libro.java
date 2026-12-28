package it.divinacommedia.contenuti;

import java.io.IOException;
import java.text.Normalizer;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import java.util.Set;

import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;
import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.json.JsonMapper;

/**
 * Il poema e le 60 tappe, in memoria. I file sono una copia di quelli dell'interfaccia (npm run esporta).
 * La ricerca è per parole, non per significato: non richiede chiamate a pagamento, quindi una domanda ne usa una sola.
 */
@Component
public class Libro {

    public static final List<String> CANTICHE = List.of("inferno", "purgatorio", "paradiso");

    public record Brano(int canto, int da, int a) {
    }

    public record Personaggio(String nome, String chi) {
    }

    public record Battuta(String voce, String testo) {
    }

    public record Tappa(String id, String cantica, String luogo, String titolo, List<Integer> canti, String guida, Brano brano,
                        String parafrasi, String essenziale, String approfondimento, String pena, String contrappasso,
                        List<Personaggio> personaggi, List<Battuta> scena) {

        /** Chi è presente: Dante e la guida della tappa, se c'è. */
        public List<String> presenti() {
            return guida.isEmpty() ? List.of("Dante") : List.of("Dante", guida);
        }

        String note() {
            return luogo + ". " + titolo + ". " + essenziale + " " + approfondimento + " " + pena + " " + contrappasso + " "
                    + String.join(" ", personaggi.stream().map(p -> p.nome() + ", " + p.chi() + ".").toList());
        }
    }

    /** Chi o che cosa si trova in un canto, anche quando il poema non lo nomina. */
    public record Voce(String nome, List<String> altri, String chi, int da, int a) {
    }

    public record Canto(String cantica, int canto, String argomento, List<String> temi, List<Voce> voci) {
        public Versi versi(Voce v) {
            return new Versi(cantica, canto, v.da(), v.a());
        }
    }

    /** Una voce dell'indice con il canto in cui si trova. */
    public record Trovata(Canto canto, Voce voce) {
    }

    /** Un intervallo di versi di un canto; da e a compresi. */
    public record Versi(String cantica, int canto, int da, int a) {
        public boolean contiene(Versi v) {
            return cantica.equals(v.cantica) && canto == v.canto && da <= v.da && v.a <= a;
        }
    }

    private static final Set<String> VUOTE = Set.of("della", "delle", "dello", "degli", "dalla", "dalle", "nella", "nelle", "sulla", "sulle",
            "quale", "quali", "quando", "quanto", "quanti", "perche", "come", "cosa", "dove", "sono", "siete", "essere", "avere", "aveva", "hanno",
            "questo", "questa", "questi", "queste", "quello", "quella", "quelli", "quelle", "anche", "ancora", "molto", "poco", "tutto", "tutti",
            "dante", "virgilio", "beatrice", "commedia", "divina", "canto", "canti", "verso", "versi", "parlami", "dimmi", "spiegami", "racconta",
            "raccontami", "secondo", "senza", "sempre", "stato", "stata", "fare", "fatto", "dire", "detto", "puoi", "vuoi", "pensi", "tuo", "tua");

    private static final Set<String> CORTE = Set.of("che", "chi", "con", "per", "del", "dei", "dal", "dai", "nel", "nei", "sul", "sui", "col", "una", "uno", "gli", "tra", "fra",
            "non", "piu", "era", "suo", "sua", "sue", "tuo", "tua", "mio", "mia", "lui", "lei", "noi", "voi", "sei", "due", "tre", "ora", "poi", "sia", "san", "qui", "cui", "ogni");

    private final Map<String, List<List<String>>> testo = new LinkedHashMap<>();
    private final Map<String, Tappa> tappe = new LinkedHashMap<>();
    private final List<Canto> indice;
    private final Map<String, Set<String>> radiciNote = new HashMap<>();
    /** Tutto il poema in lettere semplici, per riconoscere una citazione vera. */
    private final String piano;

    public Libro() throws IOException {
        JsonMapper json = JsonMapper.builder().build();
        StringBuilder sb = new StringBuilder(" ");
        for (String c : CANTICHE) {
            try (var in = new ClassPathResource("contenuti/" + c + ".json").getInputStream()) {
                testo.put(c, json.readValue(in, new TypeReference<List<List<String>>>() {
                }));
            }
            testo.get(c).forEach(k -> k.forEach(v -> sb.append(lettere(v)).append(' ')));
        }
        piano = sb.toString();
        try (var in = new ClassPathResource("contenuti/tappe.json").getInputStream()) {
            for (Tappa t : json.readValue(in, new TypeReference<List<Tappa>>() {
            })) {
                tappe.put(t.id(), t);
                radiciNote.put(t.id(), radici(t.note()));
            }
        }
        try (var in = new ClassPathResource("contenuti/indice.json").getInputStream()) {
            indice = json.readValue(in, new TypeReference<List<Canto>>() {
            });
        }
    }

    public Optional<Tappa> tappa(String id) {
        return Optional.ofNullable(id == null ? null : tappe.get(id));
    }

    /** I cento canti: argomento, temi e voci con i versi. */
    public List<Canto> indice() {
        return indice;
    }

    /** Le voci dell'indice più vicine alla domanda: il nome conta più dei sinonimi, i sinonimi più della descrizione. */
    public List<Trovata> voci(String domanda, int max) {
        Set<String> q = brevi(domanda);
        record Voto(Trovata t, double p) {
        }
        List<Voto> voti = new ArrayList<>();
        for (Canto k : indice) {
            Set<String> temi = brevi(k.argomento() + " " + String.join(" ", k.temi()));
            for (Voce v : k.voci()) {
                Set<String> nome = brevi(v.nome());
                Set<String> altri = brevi(String.join(" ", v.altri()));
                Set<String> chi = brevi(v.chi());
                double p = q.stream().mapToDouble(r -> nome.contains(r) ? 5 : altri.contains(r) ? 3 : chi.contains(r) ? 2 : temi.contains(r) ? 1 : 0).sum();
                if (p > 0) {
                    voti.add(new Voto(new Trovata(k, v), p));
                }
            }
        }
        return voti.stream().sorted(Comparator.comparingDouble(Voto::p).reversed()).limit(max).map(Voto::t).toList();
    }

    public int versiDelCanto(String cantica, int canto) {
        var c = testo.get(cantica);
        return c == null || canto < 1 || canto > c.size() ? 0 : c.get(canto - 1).size();
    }

    public List<String> leggi(Versi v) {
        return testo.get(v.cantica()).get(v.canto() - 1).subList(v.da() - 1, v.a());
    }

    /** Vero se le parole compaiono di seguito nel poema, senza badare ad accenti, punteggiatura e divisione dei versi. */
    public boolean esiste(String citazione) {
        String q = lettere(citazione);
        return !q.isEmpty() && piano.contains(" " + q + " ");
    }

    /** Le altre tappe più vicine alla domanda. */
    public List<Tappa> vicine(String domanda, String esclusa, int max) {
        Set<String> q = radici(domanda);
        record Voto(Tappa t, double v) {
        }
        return tappe.values().stream().filter(t -> !t.id().equals(esclusa))
                .map(t -> new Voto(t, q.stream().filter(radiciNote.get(t.id())::contains).mapToDouble(this::peso).sum()))
                .filter(x -> x.v() >= 1.5).sorted(Comparator.comparingDouble(Voto::v).reversed()).limit(max).map(Voto::t).toList();
    }

    /** Una parola presente in molte tappe distingue poco. */
    private double peso(String radice) {
        long in = radiciNote.values().stream().filter(s -> s.contains(radice)).count();
        return in == 0 ? 0 : Math.log((tappe.size() + 1.0) / in);
    }

    /** Gruppi di terzine che contengono le parole della domanda, fuori dal canto già fornito per intero. "qui" è null per cercare ovunque. */
    public List<Versi> cerca(String domanda, Tappa qui, int max) {
        Set<String> q = radici(domanda);
        if (q.isEmpty()) {
            return List.of();
        }
        Map<Versi, Set<String>> colpi = new LinkedHashMap<>();
        Map<String, Integer> frequenza = new HashMap<>();
        testo.forEach((c, canti) -> {
            for (int k = 0; k < canti.size(); k++) {
                List<String> v = canti.get(k);
                for (int i = 0; i < v.size(); i += 3) {
                    Set<String> in = new HashSet<>();
                    for (int j = i; j < Math.min(v.size(), i + 3); j++) {
                        in.addAll(radici(v.get(j)));
                    }
                    in.retainAll(q);
                    in.forEach(r -> frequenza.merge(r, 1, Integer::sum));
                    boolean giaDato = qui != null && c.equals(qui.cantica()) && k + 1 == qui.brano().canto();
                    if (!in.isEmpty() && !giaDato) {
                        colpi.put(new Versi(c, k + 1, Math.max(1, i - 2), Math.min(v.size(), i + 6)), in);
                    }
                }
            }
        });
        record Voto(Versi v, double p) {
        }
        List<Voto> ordinati = colpi.entrySet().stream().map(e -> {
            double p = e.getValue().stream().mapToDouble(r -> Math.log(4745.0 / frequenza.get(r))).sum();
            boolean stessaTappa = qui != null && e.getKey().cantica().equals(qui.cantica()) && qui.canti().contains(e.getKey().canto());
            return new Voto(e.getKey(), stessaTappa ? p * 1.5 : p);
        }).filter(x -> x.p() > 4).sorted(Comparator.comparingDouble(Voto::p).reversed()).toList();
        List<Versi> scelti = new ArrayList<>();
        for (Voto x : ordinati) {
            Versi v = x.v();
            if (scelti.stream().noneMatch(s -> s.cantica().equals(v.cantica()) && s.canto() == v.canto() && s.da() <= v.a() && v.da() <= s.a())) {
                scelti.add(v);
            }
            if (scelti.size() == max) {
                break;
            }
        }
        return scelti;
    }

    static String lettere(String s) {
        return Normalizer.normalize(s, Normalizer.Form.NFD).replaceAll("\\p{M}", "").toLowerCase(Locale.ROOT).replaceAll("[^a-z]+", " ").strip();
    }

    /** Come radici, ma tiene anche i nomi di tre lettere: Pia, Lia. */
    private static Set<String> brevi(String s) {
        Set<String> r = radici(s);
        for (String p : lettere(s).split(" ")) {
            if (p.length() == 3 && !CORTE.contains(p)) {
                r.add(p);
            }
        }
        return r;
    }

    /** Radici approssimative: le prime sei lettere delle parole di almeno quattro. */
    static Set<String> radici(String s) {
        Set<String> r = new HashSet<>();
        for (String p : lettere(s).split(" ")) {
            if (p.length() >= 4 && !VUOTE.contains(p)) {
                r.add(p.length() > 6 ? p.substring(0, 6) : p.length() > 4 ? p.substring(0, p.length() - 1) : p);
            }
        }
        return r;
    }
}
