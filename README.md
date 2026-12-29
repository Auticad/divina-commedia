# Divina Commedia

Il viaggio di Dante su uno spaccato 3D del suo mondo: l'Inferno sotto Gerusalemme, il monte del Purgatorio agli antipodi, i cieli intorno.

- **60 tappe** dalla selva oscura alla visione di Dio. Per ognuna: racconto, versi con parafrasi, approfondimento, personaggi, pena e contrappasso.
- **I 100 canti** completi, 14.233 versi, con un argomento per canto e una ricerca che trova persone, luoghi e temi anche quando il poema non li nomina. Ogni risultato ha il suo link.
- **60 scene di dialogo** tra Dante e la sua guida, con le battute sulla mappa.
- **Sei percorsi tematici** sulla mappa: amore, politica, esilio, poesia, salvezza, Dante e Virgilio.
- **Ripasso** con 156 domande: racconto, versi da riconoscere, pene. I risultati restano sul dispositivo.
- **Chat**, in ogni tappa e su tutti i canti: domande ai personaggi e dialoghi su un tema scelto, scritti o dettati, con al massimo 20 chiamate al giorno (solo nell'app sul PC).
- **Lettura ad alta voce** di scene, versi, spiegazioni e canti interi, con le voci del browser e un ritmo adatto ai versi.
- Si installa come app e funziona senza rete.

Parafrasi, spiegazioni, dialoghi e domande sono scritti con l'aiuto dell'AI. I testi sono stati ricontrollati, sempre con l'AI, sul poema e sull'Enciclopedia Dantesca, ma non da uno specialista: ogni tappa indica versi e voci usate. Decisioni e fasi: [docs/progetto.md](docs/progetto.md).

## Avvio

Serve Docker Desktop.

- **Windows, consigliato:** doppio clic su `Crea icona sul Desktop.bat`, una volta sola. L'icona accende Docker, avvia l'app e la ferma quando chiudi la finestra.
- **Windows, con finestra di comando:** doppio clic su `Divina-Commedia.bat`.
- **A mano (PowerShell):**

```powershell
.\scripts\init-secrets.ps1
docker compose up -d --build
```

Poi apri <http://localhost:8100>. Mappa e canti non chiedono accesso. Per le domande ai personaggi e la pagina Stato: utente `admin`, password nel file `secrets\admin_password`.

Le chiavi si leggono dalle variabili d'ambiente `OPENAI_API_KEY` e `APP_ANTHROPIC_API_KEY`; nella cartella `secrets\`, esclusa da Git, restano solo le password.

## Dal telefono

A PC acceso e app avviata: doppio clic su `Divina-Commedia-iPhone.bat`. Rende l'app raggiungibile dai tuoi dispositivi con [Tailscale](https://tailscale.com), senza pubblicarla. Guida: `docs/F4-dal-telefono.html`.

## Come risponde un personaggio

Ogni domanda usa una sola chiamata. Il backend prepara il contesto (note della tappa, canto, passi trovati per parole), prenota un posto nel tetto e chiama il modello. Il modello indica i versi con il riferimento e il testo lo mette l'app, dal poema; i riferimenti a versi non forniti si scartano. Fino all'8 gennaio 2027 risponde Anthropic, poi OpenAI.

## Struttura

| Cartella | Contenuto |
|---|---|
| `frontend/` | React 19, TypeScript, Vite, Tabler, Three.js |
| `frontend/src/contenuti/` | tappe, scene, indice dei canti, rimandi al poema, fonti, percorsi e domande |
| `frontend/public/testo/` | i 100 canti |
| `backend/` | Java 21, Spring Boot 4.2, Spring Security, Flyway |
| `backend/src/main/resources/contenuti/` | copia di tappe, indice e canti per il backend: si aggiorna con `npm run esporta` |
| `docs/` | progetto e guida di ogni fase |

Database: PostgreSQL 17 con pgvector.

## Test

```bash
cd frontend && npm ci && npm test && npm run build
cd backend && mvn test     # con Docker acceso, oppure DC_TEST_JDBC_URL verso un PostgreSQL con pgvector
```

## Versione pubblica

`npm run build:pages` produce un sito statico, pubblicato su GitHub Pages da `pages.yml`: mappa, tappe e canti, senza server e senza chiavi.

## Fonti e licenza

Testo del poema: edizione digitale del Project Gutenberg (copia di [asperti/Dante](https://github.com/asperti/Dante)), confrontata verso per verso con Wikisource (copia di [fabiovalse/Divina-Commedia-Visualization](https://github.com/fabiovalse/Divina-Commedia-Visualization)). Il poema è di pubblico dominio. Codice: MIT, vedi [LICENSE](LICENSE). Caratteri Inter ed EB Garamond: SIL Open Font License.
