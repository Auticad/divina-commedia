package it.divinacommedia.dialogo;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import it.divinacommedia.contenuti.Libro;
import it.divinacommedia.contenuti.Libro.Versi;

/**
 * Trasforma il testo del modello in battute controllate. Restano solo i personaggi ammessi, i riferimenti a versi che il modello
 * ha davvero ricevuto e le virgolette basse intorno a parole che esistono nel poema.
 */
final class Lettore {

    record Riga(String voce, String testo, List<Versi> versi) {
    }

    private static final int MAX_VERSI = 9;
    private static final int MAX_RIFERIMENTI = 2;
    private static final Pattern NOME = Pattern.compile("^[\\s*_-]*(DANTE|VIRGILIO|BEATRICE|BERNARDO)[\\s*_]*:[\\s*_]*(.*)$", Pattern.CASE_INSENSITIVE);
    private static final Pattern RIFERIMENTO = Pattern.compile("\\[\\s*(Inferno|Purgatorio|Paradiso|Inf\\.?|Purg\\.?|Par\\.?)\\s+(\\d{1,2}|[IVXL]+)\\s*,\\s*(\\d{1,3})(?:\\s*[-–]\\s*(\\d{1,3}))?\\s*]",
            Pattern.CASE_INSENSITIVE);
    private static final Pattern CITAZIONE = Pattern.compile("«([^»]*)»");

    private Lettore() {
    }

    static List<Riga> leggi(String uscita, List<String> ammessi, List<Versi> forniti, Libro libro) {
        List<String[]> grezze = new ArrayList<>();
        for (String riga : uscita.strip().split("\\R")) {
            if (riga.isBlank()) {
                continue;
            }
            Matcher m = NOME.matcher(riga);
            if (m.matches()) {
                grezze.add(new String[] {m.group(1), m.group(2)});
            } else if (!grezze.isEmpty()) {
                grezze.getLast()[1] += " " + riga.strip();
            } else if (ammessi.size() == 1) {
                grezze.add(new String[] {ammessi.getFirst(), riga.strip()});      // il nome mancante non è ambiguo
            }
        }
        List<Riga> righe = new ArrayList<>();
        int riferimenti = 0;
        for (String[] g : grezze) {
            String voce = ammessi.stream().filter(a -> a.equalsIgnoreCase(g[0])).findFirst().orElse(null);
            if (voce == null) {
                continue;
            }
            List<Versi> versi = new ArrayList<>();
            Matcher m = RIFERIMENTO.matcher(g[1]);
            while (m.find()) {
                Versi v = versi(m, libro);
                if (v != null && riferimenti < MAX_RIFERIMENTI && forniti.stream().anyMatch(f -> f.contiene(v)) && !versi.contains(v)) {
                    versi.add(v);
                    riferimenti++;
                }
            }
            String testo = m.reset().replaceAll("");
            // un riferimento scritto male non deve restare a schermo
            testo = testo.replaceAll("(?i)\\[[^\\]]*(inf|purg|par)[^\\]]*]", "");
            testo = CITAZIONE.matcher(testo).replaceAll(q -> Matcher.quoteReplacement(libro.esiste(q.group(1)) ? q.group() : "“" + q.group(1) + "”"));
            testo = testo.replaceAll("[*_#`]", "").replaceAll("\\s+", " ").replaceAll("\\s+([.,;:!?])", "$1").strip();
            if (testo.length() > 1) {
                righe.add(new Riga(voce, testo, List.copyOf(versi)));
            }
        }
        return righe;
    }

    private static Versi versi(Matcher m, Libro libro) {
        String c = m.group(1).toLowerCase(Locale.ROOT);
        String cantica = c.startsWith("i") ? "inferno" : c.startsWith("pu") ? "purgatorio" : "paradiso";
        int canto = m.group(2).matches("\\d+") ? Integer.parseInt(m.group(2)) : romano(m.group(2).toUpperCase(Locale.ROOT));
        int da = Integer.parseInt(m.group(3));
        int a = m.group(4) == null ? da : Integer.parseInt(m.group(4));
        int max = libro.versiDelCanto(cantica, canto);
        if (da < 1 || a < da || a > max) {
            return null;
        }
        return new Versi(cantica, canto, da, Math.min(a, da + MAX_VERSI - 1));
    }

    static int romano(String s) {
        int t = 0;
        for (int i = 0; i < s.length(); i++) {
            int v = valore(s.charAt(i));
            t += i + 1 < s.length() && valore(s.charAt(i + 1)) > v ? -v : v;
        }
        return t;
    }

    private static int valore(char c) {
        return switch (c) {
            case 'I' -> 1;
            case 'V' -> 5;
            case 'X' -> 10;
            default -> 50;
        };
    }
}
