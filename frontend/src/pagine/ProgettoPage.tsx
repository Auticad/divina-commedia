import { useEffect } from 'react'
import { STATICA } from '../api'
import { TAPPE } from '../contenuti/indice'

export default function ProgettoPage() {
  useEffect(() => { document.title = 'Progetto, Divina Commedia'; window.scrollTo(0, 0) }, [])
  return (
    <main className="pagina testo">
      <h1>Che cosa stai leggendo</h1>
      <div className="card card-body">
      <p>Quest’app racconta la Commedia seguendo il cammino di Dante in {TAPPE.length} tappe. Alcune cose sono di Dante, altre no: ecco come distinguerle.</p>
      <h2>Di Dante</h2>
      <p>I 14.233 versi dei cento canti, nella pagina Canti e nella scheda Versi. Vengono dall’edizione digitale del Project Gutenberg e sono stati confrontati verso per verso con quella di Wikisource. Nelle spiegazioni, le parole tra «virgolette basse» sono citazioni letterali del poema.</p>
      <h2>Non di Dante</h2>
      <p>Parafrasi, spiegazioni e scene sono state scritte per l’app con l’aiuto dell’intelligenza artificiale e non sono state riviste da uno specialista. Il 28 dicembre 2026 le tappe sono state ricontrollate sul testo del poema e, per i fatti storici, su voci dell’Enciclopedia Dantesca e del Dizionario Biografico degli Italiani. Nella scheda Approfondisci trovi i versi e le voci usate. Il controllo l’ha fatto l’AI: per un esame confronta sempre con un’edizione commentata.</p>
      <p>La ricerca nella pagina Canti usa un indice scritto per l’app: un argomento per ogni canto e 330 voci con i versi, che comprendono persone mai nominate, come Paolo Malatesta. Non è un indice completo di tutti i nomi.</p>
      <p>Anche i percorsi e le domande di ripasso sono scritti per l’app. I risultati del ripasso restano su questo dispositivo.</p>
      {!STATICA && <><h2>Le risposte dal vivo</h2><p>Quando parli con i personaggi risponde un modello di intelligenza artificiale, che può sbagliare. Riceve il canto della tappa e i passi più vicini alla tua domanda. I versi mostrati con il riferimento li prende l’app dal poema, non li scrive il modello. La domanda e il contesto vanno al fornitore, Anthropic o OpenAI; le risposte restano salvate sul tuo computer finché non le elimini.</p></>}
      <h2>La lettura ad alta voce</h2>
      <p>Usa le voci italiane del tuo browser, quindi cambia da un dispositivo all’altro. In Edge legge Elsa online. Accanto al pulsante Ascolta puoi cambiare voce e ritmo. Le voci online di Edge e quelle di Google in Chrome elaborano il testo sui server del produttore; lo stesso vale per la dettatura.</p>
      <h2>La mappa</h2>
      <p>È un’interpretazione. Dante dà poche misure, e gli studiosi disegnano l’Inferno in modi diversi dal Quattrocento. Le proporzioni qui sono scelte per la lettura: la vera distanza dal centro della Terra alla superficie renderebbe invisibili le bolge. Il percorso gira sempre dalla stessa parte e non chiude mai il cerchio, come dice Virgilio nel canto XIV dell’Inferno. Al centro della Terra la carta si capovolge, perché lì l’alto e il basso si scambiano.</p>
      {STATICA && <><h2>I dialoghi dal vivo</h2><p>Questa è la versione pubblica. Le conversazioni generate sul momento sono disponibili solo nell’app installata sul computer, perché richiedono una chiave personale che non può stare in un sito aperto a tutti.</p></>}
      <h2>Licenze</h2>
      <p>Il poema è di pubblico dominio. Il codice è distribuito con licenza MIT. Caratteri: Inter ed EB Garamond, licenza SIL Open Font. Interfaccia e icone: Tabler, licenza MIT.</p>
      </div>
    </main>
  )
}
