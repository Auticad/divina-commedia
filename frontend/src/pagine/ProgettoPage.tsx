import { useEffect } from 'react'
import { STATICA } from '../api'
import { TAPPE } from '../contenuti/indice'

export default function ProgettoPage() {
  useEffect(() => { document.title = 'Progetto, Divina Commedia'; window.scrollTo(0, 0) }, [])
  return (
    <main className="pagina testo">
      <h1>Che cosa stai leggendo</h1>
      <p>Quest’app racconta la Commedia seguendo il cammino di Dante in {TAPPE.length} tappe. Alcune cose sono di Dante, altre no: ecco come distinguerle.</p>
      <h2>Di Dante</h2>
      <p>I 14.233 versi dei cento canti, nella pagina Canti e nella scheda Versi. Vengono dall’edizione digitale del Project Gutenberg e sono stati confrontati verso per verso con quella di Wikisource. Nelle spiegazioni, le parole tra «virgolette basse» sono citazioni letterali del poema.</p>
      <h2>Non di Dante</h2>
      <p>Parafrasi, spiegazioni e dialoghi sono stati scritti per l’app con l’aiuto dell’intelligenza artificiale e non sono stati rivisti da uno specialista. Se una spiegazione è importante per te, per esempio per un esame, confrontala con un’edizione commentata.</p>
      <h2>La lettura ad alta voce</h2>
      <p>Usa le voci italiane del tuo browser, quindi cambia da un dispositivo all’altro. Alcune voci, in particolare quelle dette online o naturali di Edge e quelle di Google in Chrome, elaborano il testo sui server del produttore.</p>
      <h2>La mappa</h2>
      <p>È un’interpretazione. Dante dà poche misure, e gli studiosi disegnano l’Inferno in modi diversi dal Quattrocento. Le proporzioni qui sono scelte per la lettura: la vera distanza dal centro della Terra alla superficie renderebbe invisibili le bolge. Il percorso gira sempre dalla stessa parte e non chiude mai il cerchio, come dice Virgilio nel canto XIV dell’Inferno. Al centro della Terra la carta si capovolge, perché lì l’alto e il basso si scambiano.</p>
      {STATICA && <><h2>I dialoghi dal vivo</h2><p>Questa è la versione pubblica. Le conversazioni generate sul momento saranno disponibili solo nell’app installata sul computer, perché richiedono una chiave personale che non può stare in un sito aperto a tutti.</p></>}
      <h2>Licenze</h2>
      <p>Il poema è di pubblico dominio. Il codice è distribuito con licenza MIT. Caratteri: IM Fell English ed EB Garamond, licenza SIL Open Font.</p>
    </main>
  )
}
