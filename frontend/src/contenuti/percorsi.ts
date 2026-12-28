/** Un filo che attraversa il viaggio. Ogni nodo dice che cosa aggiunge quella tappa al tema. */
export interface Percorso { id: string; nome: string; domanda: string; nodi: { tappa: string; testo: string }[] }

export const PERCORSI: Percorso[] = [
  {
    id: 'amore', nome: 'L’amore', domanda: 'La stessa forza può perdere e salvare?',
    nodi: [
      { tappa: 'lussuriosi', testo: 'Si parte da un amore che non sceglie. Francesca lo racconta come una legge a cui non si può resistere: è proprio questo che il viaggio metterà in discussione.' },
      { tappa: 'iracondi', testo: 'Nel canto XVII Virgilio dà la chiave: l’amore è il seme di ogni virtù e di ogni colpa. Conta che cosa si ama, e quanto.' },
      { tappa: 'accidiosi', testo: 'Il desiderio nasce da solo, ma dentro di noi c’è chi custodisce la soglia. È la risposta a Francesca: si può dire di no.' },
      { tappa: 'lussuriosi-purgatorio', testo: 'I poeti d’amore passano nel fuoco. Non rinnegano ciò che hanno cantato: lo purificano.' },
      { tappa: 'beatrice', testo: 'L’antica fiamma torna, ma Beatrice non consola: rimprovera. Amare lei doveva insegnare ad amare oltre lei.' },
      { tappa: 'luna', testo: 'Piccarda ama senza volere di più. La pace, qui, è desiderare ciò che si ha.' },
      { tappa: 'venere', testo: 'In cielo c’è posto anche per Cunizza, che molto amò. La stessa inclinazione, orientata bene, diventa beatitudine.' },
      { tappa: 'visione', testo: 'L’ultima parola del tema: l’amore non trascina più nessuno, muove il sole e le altre stelle.' },
    ],
  },
  {
    id: 'politica', nome: 'La politica', domanda: 'Chi ha rovinato Firenze, l’Italia e l’Impero?',
    nodi: [
      { tappa: 'golosi', testo: 'Primo dei tre canti sesti: Firenze. Ciacco indica tre cause della rovina: superbia, invidia e avarizia.' },
      { tappa: 'eretici', testo: 'Farinata è un nemico, ma salvò la città quando tutti volevano distruggerla. L’odio di parte può convivere con l’amore per la patria.' },
      { tappa: 'bolgia-3', testo: 'I papi hanno fatto dell’oro il loro dio. Per Dante il guaio comincia quando la Chiesa diventa ricca.' },
      { tappa: 'giudecca', testo: 'Nelle bocche di Lucifero stanno Giuda e gli uccisori di Cesare: tradire l’Impero pesa quasi quanto tradire Cristo.' },
      { tappa: 'sordello', testo: 'Secondo canto sesto: l’Italia. Due sconosciuti si abbracciano per il nome di una città, mentre i vivi si sbranano dentro le stesse mura.' },
      { tappa: 'iracondi', testo: 'Marco Lombardo dà la diagnosi: Roma aveva due soli, il papa e l’imperatore. Da quando uno ha spento l’altro, il mondo va male.' },
      { tappa: 'mercurio', testo: 'Terzo canto sesto: l’Impero. Giustiniano rimprovera insieme guelfi e ghibellini, chi combatte l’aquila e chi se ne appropria.' },
      { tappa: 'marte', testo: 'Il conto lo paga Dante. La politica della sua città diventa la sua vita: l’esilio.' },
    ],
  },
  {
    id: 'esilio', nome: 'L’esilio', domanda: 'Quante volte gli viene annunciato, prima di capirlo?',
    nodi: [
      { tappa: 'golosi', testo: 'Primo accenno: una parte caccerà l’altra. Dante ascolta come se riguardasse solo la città.' },
      { tappa: 'eretici', testo: 'Farinata lo dice a lui: entro cinquanta lune saprai quanto pesa l’arte di tornare.' },
      { tappa: 'sabbione', testo: 'Brunetto avverte: i tuoi concittadini ti saranno nemici, proprio per il bene che farai.' },
      { tappa: 'bolgia-7', testo: 'Vanni Fucci usa la profezia come un coltello: annuncia la sconfitta dei Bianchi perché Dante ne soffra.' },
      { tappa: 'valletta', testo: 'Una notizia diversa: entro sette anni saprà di persona quanto è ospitale la casa dei Malaspina. Per averne bisogno, dovrà aver perso la sua.' },
      { tappa: 'superbi', testo: 'Oderisi parla di chi tremò chiedendo denaro per un amico, e aggiunge: presto i tuoi vicini faranno in modo che tu capisca.' },
      { tappa: 'mercurio', testo: 'Romeo, che lascia la corte povero e vecchio, è un ritratto dell’esule prima dell’esilio.' },
      { tappa: 'marte', testo: 'Cacciaguida toglie ogni velo: il pane salato, le scale degli altri, i cattivi compagni. E affida a Dante un compito: raccontare tutto.' },
    ],
  },
  {
    id: 'poesia', nome: 'La poesia', domanda: 'Che cosa può fare un libro a chi lo legge?',
    nodi: [
      { tappa: 'limbo', testo: 'I grandi antichi accolgono Dante come sesto. È la dichiarazione di un’ambizione: stare in quella schiera.' },
      { tappa: 'lussuriosi', testo: 'Un libro può perdere. Francesca e Paolo imitano una pagina, e Dante, che di amore ha scritto, sviene.' },
      { tappa: 'bolgia-7', testo: 'La gara con gli antichi si fa aperta: tacciano Lucano e Ovidio, dice, perché non hanno mai visto questo.' },
      { tappa: 'spiaggia', testo: 'Casella canta una canzone di Dante, e tutti dimenticano dove dovevano andare. La bellezza consola, ma può fermare.' },
      { tappa: 'superbi', testo: 'Quanto dura la fama di un poeta? Quanto un soffio di vento, risponde Oderisi. Dante intanto accenna a sé stesso.' },
      { tappa: 'avari-purgatorio', testo: 'Un libro può salvare. Un verso di Virgilio portò Stazio alla fede, all’insaputa di chi l’aveva scritto.' },
      { tappa: 'golosi-purgatorio', testo: 'Dante spiega come scrive: quando Amore parla dentro, prende nota. Bonagiunta trova il nome, dolce stil novo.' },
      { tappa: 'lussuriosi-purgatorio', testo: 'I maestri si cedono il posto: Guinizzelli indica Arnaut come miglior fabbro. In poesia, qui, si smette di gareggiare.' },
      { tappa: 'marte', testo: 'Lo scopo arriva alla fine: la voce di Dante sarà molesta al primo assaggio, ma poi nutrirà.' },
    ],
  },
  {
    id: 'salvezza', nome: 'Chi si salva', domanda: 'Che cosa decide la sorte di un’anima?',
    nodi: [
      { tappa: 'limbo', testo: 'Il caso più duro: persone senza colpa, escluse perché non battezzate. La domanda resterà aperta per due cantiche.' },
      { tappa: 'bolgia-8', testo: 'Guido da Montefeltro ha l’assoluzione di un papa, ricevuta prima di peccare. Non vale nulla: non ci si pente di ciò che si vuole ancora fare.' },
      { tappa: 'spiaggia', testo: 'Prima sorpresa: a guardia della salvezza c’è Catone, pagano e suicida.' },
      { tappa: 'manfredi', testo: 'Seconda sorpresa: uno scomunicato. Le condanne degli uomini non chiudono la porta a chi si volge a Dio.' },
      { tappa: 'pia', testo: 'A Buonconte basta una piccola lacrima. Suo padre Guido, con tutta la sua astuzia, è rimasto nella bolgia.' },
      { tappa: 'avari-purgatorio', testo: 'Stazio si salva grazie a Virgilio, che non si salva. È il punto in cui la regola fa più male.' },
      { tappa: 'giove', testo: 'La domanda del Limbo ottiene una risposta a metà: due pagani, Traiano e Rifeo, sono tra i beati. Nessuno, nemmeno lassù, vede il fondo della giustizia.' },
    ],
  },
  {
    id: 'virgilio', nome: 'Dante e Virgilio', domanda: 'Come si impara a fare a meno di un maestro?',
    nodi: [
      { tappa: 'selva', testo: 'Comincia con una richiesta di aiuto. Dante chiama Virgilio suo maestro e suo autore: lo conosceva già, dai libri.' },
      { tappa: 'stige', testo: 'Il primo abbraccio. Virgilio approva lo sdegno di Dante, e lo stringe al collo.' },
      { tappa: 'dite', testo: 'Il maestro sbaglia i conti: i diavoli gli chiudono la porta. Dante scopre che non può tutto.' },
      { tappa: 'gerione', testo: 'Sulla groppa del mostro, Virgilio si mette tra Dante e la coda velenosa. L’affetto si vede nei gesti.' },
      { tappa: 'bolgia-6', testo: 'Virgilio si è fidato dei diavoli e se ne va a grandi passi, turbato. Dante lo segue, e gli vuole bene lo stesso.' },
      { tappa: 'burella', testo: 'Lo porta di peso oltre il centro della Terra. È l’ultima grande fatica prima delle stelle.' },
      { tappa: 'avari-purgatorio', testo: 'Stazio cerca di abbracciargli i piedi. Dante vede il suo maestro con gli occhi di un altro allievo.' },
      { tappa: 'congedo', testo: 'La lezione finisce quando non serve più: Virgilio lo incorona signore di sé stesso.' },
      { tappa: 'eden', testo: 'Cammina ancora con lui, ma non parla. Quando Dante si volta, trova solo uno sguardo stupito quanto il suo.' },
      { tappa: 'beatrice', testo: 'Si volta ancora, come un bambino verso la madre, e non c’è più nessuno. Lo nomina tre volte in tre versi.' },
    ],
  },
]
export const percorso = (id: string | null) => PERCORSI.find((p) => p.id === id) ?? null
