# Divina Commedia: progetto e decisioni

Approvato il 28 dicembre 2026.

## Scopo

Uno strumento di studio e divulgazione: seguire il viaggio di Dante nello spazio, leggere i versi nel punto in cui accadono e capirli. L'app funziona se chi la usa sa dire dove si trova Dante, che cosa vede e perché.

## Decisioni

| Tema | Scelta | Di chi |
|---|---|---|
| Percorso | tutte e tre le cantiche; guide Virgilio, Beatrice, san Bernardo | Pietro |
| Dialoghi | tra i personaggi a ogni tappa (scritti), su un tema a scelta (generati), con chi legge, e con voce | Pietro |
| Chat fuori dal PC | dal telefono via Tailscale, a PC acceso; il sito pubblico mostra solo testi già scritti | Pietro |
| Aspetto | mappa da atlante antico; interfaccia in stile Tabler, come best-philosophers (dal 28 dicembre 2026, prima era tutta da atlante) | Pietro |
| Chiamate | 20 al giorno; Anthropic, poi OpenAI | Pietro |
| Pubblicazione | GitHub Pages e PWA | Pietro |
| Passaggio a OpenAI | automatico il 9 gennaio 2027, quando scade il credito Anthropic | proposta |
| Conteggio | si contano le chiamate vere; uno scambio intero tra i personaggi ne usa una | proposta |
| Accesso | mappa e canti aperti; password solo per stato e chat | proposta |
| Voce | Elsa online, la stessa dei corsi Udemy; ritmo lento, più lento per i versi | Pietro |
| Una chiamata per domanda | controllo di tema, risposta e riferimenti insieme; nessun nuovo tentativo automatico | proposta |
| Ricerca | per parole, non per significato: gli embedding costerebbero una seconda chiamata a domanda | proposta |
| Accesso ricordato | 30 giorni, perché i contenitori si fermano quando chiudi la finestra | proposta |
| Telefono | Tailscale sulla porta 8444, accanto al Motore V8 che usa la 8443 | proposta |
| Tappe | 60: 30 Inferno, 17 Purgatorio, 13 Paradiso | proposta |

## Regole

1. **Dante e non Dante.** I versi sono sempre riconoscibili. Nelle spiegazioni, ciò che sta tra «virgolette basse» è citazione letterale: un test lo controlla nel testo del poema.
2. **Dialoghi.** Sono scene scritte per l'app o generate, e la pagina lo dice. Nelle scene non si usano virgolette basse: un test lo controlla.
3. **Testo.** 14.233 versi da due edizioni digitali confrontate. Differivano in 41 versi: 16 corretti nella base, 25 lezioni conservate. L'elenco è in `scripts/prepara-testo.py`.
4. **Mappa.** Uno schema, non una scala reale. Il percorso infernale gira sempre a sinistra senza chiudere il cerchio (Inf. XIV, 124-127) e al centro della Terra la carta si capovolge (Inf. XXXIV, 76-111).
5. **Chiavi.** Solo nel backend. Mai nel sito pubblico, mai nei log.

6. **Versi nelle risposte.** Il modello non scrive versi: indica il riferimento, e l'app mostra il testo del poema. Un riferimento a versi che non gli sono stati dati viene scartato; una citazione tra virgolette basse che non esiste nel poema perde le virgolette basse.
7. **Limiti della chat.** Dante, la Commedia e ciò che serve a capirla. Se chi scrive lascia capire di essere in pericolo, il personaggio esce dal ruolo e l'app indica il 112 e Telefono Amico.
8. **Fonti.** Ogni tappa rimanda ai versi su cui si basa; per i fatti storici, a voci consultate. Le correzioni della revisione sono in `F6-revisione-percorsi-ripasso.html`.
9. **Virgilio tace dopo Purg. XXVII.** Nell'Eden è presente ma non parla: la scena è solo di Dante.
10. **Ripasso.** Nessuna chiamata AI, risultati solo nel browser.
11. **Ricerca.** Usa un indice scritto a mano (`contenuti/canti.ts`), non l'AI: è immediata, gratuita e funziona anche nel sito pubblico. Se trova solo una parte delle parole, lo dice.
12. **Chat sui canti.** Una sola chiamata, dentro lo stesso tetto. Il modello riceve l'indice dei cento canti e può citare solo i passi elencati lì o forniti per esteso.

## Strade valutate

- **Un solo frontend per le due versioni (scelta).** La versione pubblica è la stessa app senza server. Niente doppioni.
- **Base di best-philosophers per il backend (scelta).** Accesso, sicurezza e avvio con un clic sono già collaudati. Si copia solo ciò che serve.
- **Contenuti nel database.** Scartata: il sito pubblico non ha un database, e i testi andrebbero esportati ogni volta.
- **Modelli 3D pronti.** Scartata: pesano, hanno licenze da verificare e stonano con lo stile da incisione. Qui la geometria è calcolata.

- **Spring AI per la chat.** Annunciato all'inizio, poi scartato: può ritentare da solo una chiamata, e il tetto deve contare quelle vere. Al suo posto un client HTTP di circa 150 righe, come in meccanica-quantistica.
- **Ricerca per significato con vettori.** Valutata per la ricerca nei canti e scartata per ora: ogni ricerca userebbe un servizio esterno, e nel sito pubblico non funzionerebbe. L'indice risolve i casi concreti, come le persone mai nominate.
- **pgvector.** Installato ma non usato dalla chat. Resta pronto se la ricerca per parole si rivelasse insufficiente.

## Fasi

| Fase | Contenuto | Si chiude quando | Stato |
|---|---|---|---|
| F0 | struttura, testo dei canti, database, accesso, avvio, PWA, Pages | l'app parte sul PC | chiusa il 28 dicembre 2026 |
| F1 | spaccato 3D, 60 tappe, canti e ricerca | il formato è approvato | approvata il 28 dicembre 2026 |
| F2 | dialoghi scritti per tutte le tappe, lettura ad alta voce | ogni tappa ha la sua scena | approvata il 28 dicembre 2026, voce compresa |
| F3 | chat con i personaggi e dialoghi su un tema, dettatura | la ventunesima chiamata non parte; i versi citati esistono | provata da Pietro il 28 dicembre 2026 |
| F4 | uso dal telefono con Tailscale | la chat risponde dall'iPhone | provata da Pietro sull'iPhone il 28 dicembre 2026 |
| F5 | prove finali e pubblicazione | il push è di Pietro | pubblicata e verificata il 28 dicembre 2026 |
| F6 | revisione dei testi con le fonti, percorsi tematici, ripasso | Pietro la prova e pubblica | pubblicata il 28 dicembre 2026 |
| F7 | ricerca per contesto, chat sui cento canti, link ai risultati | «Paolo» porta al canto V; la chat resta nelle 20 chiamate | scritta il 28 dicembre 2026, da provare |
| F8 | interfaccia in stile Tabler | tutte le pagine leggibili su PC e iPhone | scritta il 28 dicembre 2026, da provare |

## Correzioni

- 28 dicembre 2026: ingrandendo la mappa si poteva solo ruotare. Ora il trascinamento sposta, lo zoom va verso il puntatore e ogni tappa resta cliccabile, con il nome o con un punto.
- 28 dicembre 2026: la voce era metallica e veloce. L'app leggeva con la prima voce disponibile, quella del sistema, e ne alterava il tono. Ora aspetta le voci online, usa Elsa senza alterarla e rallenta: 0,78 per i versi, 0,87 per i dialoghi, 0,92 per la prosa.
- 28 dicembre 2026: con il cursore in una casella di testo le frecce cambiavano tappa.
- 28 dicembre 2026: Pietro non trovava più la chat. Era dentro Dialogo, sotto «Parla con loro», e si richiudeva a ogni cambio di tappa. Ora è una scheda a sé, che resta aperta passando da una tappa all'altra.
