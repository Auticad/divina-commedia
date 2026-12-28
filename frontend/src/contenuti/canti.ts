import type { Cantica } from './tipi'

/** Chi o che cosa si trova in un canto, anche quando il poema non lo nomina. "altri" sono i modi in cui si può cercare. */
export interface VoceCanto { nome: string; altri?: string[]; chi: string; da: number; a: number }
export interface Canto { argomento: string; temi: string[]; voci: VoceCanto[] }

/** CANTI.inferno[4] è il canto V. */
export const CANTI: Record<Cantica, Canto[]> = {
  inferno: [
    { // 1
      argomento: 'Dante si smarrisce in una selva oscura e tre belve gli impediscono di salire il colle. Virgilio gli appare e gli propone un altro viaggio.',
      temi: ['smarrimento', 'paura', 'peccato', 'inizio del viaggio', 'allegoria'],
      voci: [
        { nome: 'Selva oscura', chi: 'l’inizio del poema', da: 1, a: 12 },
        { nome: 'Lonza, leone e lupa', altri: ['tre belve', 'tre fiere'], chi: 'le tre belve che sbarrano la strada', da: 31, a: 63 },
        { nome: 'Virgilio', altri: ['Eneide', 'Enea'], chi: 'l’ombra si presenta senza dire il nome', da: 67, a: 78 },
        { nome: 'Veltro', altri: ['profezia'], chi: 'chi caccerà la lupa: l’identità è discussa', da: 100, a: 114 },
      ],
    },
    { // 2
      argomento: 'Dante teme di non essere degno del viaggio. Virgilio gli racconta che tre donne del cielo si sono mosse per lui.',
      temi: ['dubbio', 'viltà', 'coraggio', 'grazia', 'invocazione alle Muse'],
      voci: [
        { nome: 'San Paolo', altri: ['apostolo Paolo', 'Enea', 'Vaso d’elezione'], chi: 'i due che visitarono l’aldilà da vivi: Paolo è il «Vas d’elezïone»', da: 13, a: 36 },
        { nome: 'Beatrice', chi: 'scende nel Limbo a chiedere aiuto a Virgilio', da: 52, a: 78 },
        { nome: 'Maria', altri: ['Vergine', 'Madonna'], chi: 'la donna gentile che si commuove in cielo, non nominata', da: 94, a: 99 },
        { nome: 'Santa Lucia', altri: ['Rachele'], chi: 'manda Beatrice in soccorso di Dante', da: 100, a: 111 },
      ],
    },
    { // 3
      argomento: 'Oltre la porta dell’inferno corrono gli ignavi. Sull’Acheronte Caronte traghetta le anime; Dante sviene.',
      temi: ['ignavia', 'indifferenza', 'viltà', 'speranza perduta', 'scelta'],
      voci: [
        { nome: 'Porta dell’inferno', altri: ['scritta sulla porta'], chi: 'le parole incise sopra la porta', da: 1, a: 12 },
        { nome: 'Ignavi', altri: ['pusillanimi', 'angeli neutrali'], chi: 'chi non scelse mai', da: 34, a: 66 },
        { nome: 'Celestino V', altri: ['Pietro da Morrone', 'gran rifiuto', 'papa'], chi: 'non è nominato: è l’identificazione più diffusa di chi fece il gran rifiuto', da: 58, a: 60 },
        { nome: 'Caronte', altri: ['Acheronte', 'traghettatore'], chi: 'il traghettatore dei morti', da: 82, a: 114 },
      ],
    },
    { // 4
      argomento: 'Nel Limbo stanno i non battezzati e i giusti vissuti prima di Cristo. Dante è accolto tra i grandi poeti antichi.',
      temi: ['battesimo', 'giustizia divina', 'antichi', 'poesia', 'filosofia', 'desiderio'],
      voci: [
        { nome: 'Discesa di Cristo agli inferi', altri: ['Gesù', 'Adamo', 'Abele', 'Noè', 'Mosè', 'Abramo', 'Davide', 'Isacco', 'Giacobbe'], chi: 'Cristo, mai nominato, libera i patriarchi', da: 52, a: 63 },
        { nome: 'Omero, Orazio, Ovidio e Lucano', altri: ['poeti antichi', 'bella scola'], chi: 'i poeti che accolgono Dante', da: 88, a: 102 },
        { nome: 'Cesare, Ettore, Enea e il Saladino', altri: ['Lucrezia', 'Bruto', 'Camilla', 'Elettra', 'Lavinia'], chi: 'gli eroi antichi, e il Saladino in disparte', da: 121, a: 132 },
        { nome: 'Aristotele, Socrate e Platone', altri: ['filosofi antichi', 'Democrito', 'Diogene', 'Seneca', 'Cicerone'], chi: 'Aristotele è «’l maestro di color che sanno»', da: 130, a: 141 },
        { nome: 'Avicenna, Averroè, Ippocrate e Galeno', altri: ['Euclide', 'Tolomeo', 'medici', 'scienziati'], chi: 'scienziati e medici', da: 142, a: 144 },
      ],
    },
    { // 5
      argomento: 'Minosse giudica le anime. Una bufera trascina i lussuriosi: Francesca racconta il suo amore, Paolo piange, Dante sviene.',
      temi: ['lussuria', 'amore', 'passione', 'adulterio', 'pietà', 'lettura', 'bufera'],
      voci: [
        { nome: 'Minosse', chi: 'il giudice che assegna le anime ai cerchi', da: 4, a: 15 },
        { nome: 'Semiramide, Didone, Cleopatra ed Elena', altri: ['Achille', 'Paride', 'Tristano', 'amanti antichi'], chi: 'gli amanti famosi nella bufera', da: 52, a: 66 },
        { nome: 'Paolo Malatesta e Francesca da Rimini', altri: ['Paolo e Francesca', 'Francesca da Polenta', 'Gianciotto'], chi: 'Paolo non è mai nominato: piange mentre Francesca racconta', da: 97, a: 142 },
        { nome: 'Lancillotto e Ginevra', altri: ['Galeotto'], chi: 'il libro che leggevano insieme', da: 127, a: 138 },
      ],
    },
    { // 6
      argomento: 'Sotto una pioggia sporca i golosi sono straziati da Cerbero. Ciacco annuncia le lotte di Firenze.',
      temi: ['gola', 'golosi', 'cibo', 'politica', 'Firenze', 'discordia', 'profezia'],
      voci: [
        { nome: 'Cerbero', chi: 'il cane a tre teste', da: 13, a: 24 },
        { nome: 'Ciacco', chi: 'il fiorentino goloso', da: 52, a: 60 },
        { nome: 'Bianchi e Neri', altri: ['profezia su Firenze'], chi: 'le due parti di Firenze, indicate senza nome', da: 64, a: 75 },
      ],
    },
    { // 7
      argomento: 'Avari e prodighi spingono massi. Virgilio spiega che cos’è la Fortuna; poi lo Stige, con iracondi e accidiosi.',
      temi: ['avarizia', 'denaro', 'ricchezza', 'prodigalità', 'fortuna', 'ira', 'accidia'],
      voci: [
        { nome: 'Pluto', chi: 'il demonio che grida parole oscure', da: 1, a: 9 },
        { nome: 'Avari e prodighi', altri: ['papi e cardinali avari'], chi: 'i massi spinti con il petto', da: 25, a: 48 },
        { nome: 'Fortuna', chi: 'l’intelligenza che muove i beni del mondo', da: 76, a: 96 },
        { nome: 'Iracondi e accidiosi', altri: ['Stige', 'palude'], chi: 'chi si percuote nel fango e chi vi sta sotto', da: 109, a: 126 },
      ],
    },
    { // 8
      argomento: 'Sulla barca di Flegias Dante si scontra con Filippo Argenti. I diavoli chiudono le porte della città di Dite.',
      temi: ['ira', 'sdegno', 'orgoglio', 'paura', 'ostacolo'],
      voci: [
        { nome: 'Flegias', chi: 'il barcaiolo dello Stige', da: 19, a: 24 },
        { nome: 'Filippo Argenti', altri: ['Adimari'], chi: 'il fiorentino superbo che Dante respinge', da: 31, a: 63 },
        { nome: 'Città di Dite', altri: ['mura di Dite', 'diavoli'], chi: 'le mura rosse e i diavoli sulle porte', da: 67, a: 87 },
      ],
    },
    { // 9
      argomento: 'Le Furie minacciano Dante con lo sguardo di Medusa. Un messo del cielo apre la porta di Dite.',
      temi: ['aiuto divino', 'paura', 'limite della ragione', 'allegoria'],
      voci: [
        { nome: 'Furie', altri: ['Erinni', 'Megera', 'Aletto', 'Tesifone'], chi: 'le tre donne coperte di serpenti', da: 37, a: 51 },
        { nome: 'Medusa', altri: ['Gorgone'], chi: 'la testa che trasforma in pietra', da: 52, a: 63 },
        { nome: 'Messo celeste', altri: ['angelo'], chi: 'l’inviato che apre la porta con una verghetta', da: 85, a: 102 },
        { nome: 'Eritone', altri: ['Erictho', 'Eritto', 'maga'], chi: 'la maga che mandò Virgilio in fondo all’inferno', da: 22, a: 30 },
      ],
    },
    { // 10
      argomento: 'Tra le tombe infuocate degli eretici Dante parla con Farinata degli Uberti e con il padre di Guido Cavalcanti.',
      temi: ['eresia', 'politica', 'Firenze', 'esilio', 'amicizia', 'anima', 'dolore di un padre'],
      voci: [
        { nome: 'Epicuro', altri: ['epicurei'], chi: 'chi credeva che l’anima morisse con il corpo', da: 13, a: 15 },
        { nome: 'Farinata degli Uberti', altri: ['ghibellini'], chi: 'il capo ghibellino che salvò Firenze', da: 31, a: 54 },
        { nome: 'Cavalcante dei Cavalcanti', altri: ['padre di Guido'], chi: 'non è chiamato per nome: cerca il figlio', da: 52, a: 75 },
        { nome: 'Guido Cavalcanti', altri: ['poeta', 'amico di Dante'], chi: 'il più caro amico di Dante, assente dal viaggio', da: 61, a: 66 },
        { nome: 'Federico II di Svevia', altri: ['imperatore'], chi: 'tra gli eretici, solo nominato', da: 118, a: 120 },
      ],
    },
    { // 11
      argomento: 'Fermi per abituarsi al fetore, i due poeti si orientano: Virgilio spiega come è ordinato l’inferno.',
      temi: ['ordine dell’inferno', 'violenza', 'frode', 'usura', 'etica', 'struttura', 'malizia'],
      voci: [
        { nome: 'Papa Anastasio II', altri: ['papa'], chi: 'la tomba del papa ritenuto eretico', da: 7, a: 9 },
        { nome: 'Ordinamento dell’inferno', altri: ['struttura', 'gironi', 'violenza e frode'], chi: 'come sono divise le colpe', da: 22, a: 66 },
        { nome: 'Usura', altri: ['usurai', 'lavoro'], chi: 'perché l’usura offende Dio', da: 97, a: 111 },
      ],
    },
    { // 12
      argomento: 'Superato il Minotauro, Dante attraversa il fiume di sangue dove bollono i violenti contro gli altri. Lo guida il centauro Nesso.',
      temi: ['violenza', 'omicidio', 'tirannia', 'guerra', 'sangue'],
      voci: [
        { nome: 'Minotauro', chi: 'il mostro di Creta', da: 10, a: 24 },
        { nome: 'Centauri: Chirone, Nesso e Folo', altri: ['Chirone', 'Nesso'], chi: 'i guardiani con l’arco', da: 70, a: 75 },
        { nome: 'Tiranni: Alessandro, Dionisio, Ezzelino', altri: ['Ezzelino da Romano', 'Obizzo d’Este', 'Attila', 'Pirro'], chi: 'i violenti immersi fino alle ciglia', da: 103, a: 114 },
        { nome: 'Guido di Monfort', chi: 'non è nominato: uccise un principe inglese in chiesa', da: 118, a: 120 },
      ],
    },
    { // 13
      argomento: 'In un bosco di alberi contorti sono chiusi i suicidi. Pier della Vigna difende la propria lealtà.',
      temi: ['suicidio', 'invidia', 'onore', 'fedeltà', 'corte', 'natura'],
      voci: [
        { nome: 'Arpie', chi: 'gli uccelli dal volto di donna che feriscono i rami', da: 10, a: 15 },
        { nome: 'Pier della Vigna', altri: ['Pier delle Vigne', 'Pietro', 'Federico II'], chi: 'non dice il proprio nome: era ministro di Federico II', da: 58, a: 78 },
        { nome: 'Lano da Siena e Iacopo da Santo Andrea', altri: ['scialacquatori'], chi: 'gli scialacquatori inseguiti dalle cagne', da: 115, a: 135 },
        { nome: 'Suicida fiorentino', altri: ['Firenze', 'Marte'], chi: 'si impiccò in casa propria; il nome non è detto', da: 142, a: 151 },
      ],
    },
    { // 14
      argomento: 'Sul sabbione cade una pioggia di fuoco. Capaneo sfida ancora Dio; Virgilio spiega l’origine dei fiumi infernali.',
      temi: ['bestemmia', 'superbia', 'ribellione', 'fuoco', 'storia dell’umanità'],
      voci: [
        { nome: 'Capaneo', chi: 'il gigante che non si piega', da: 46, a: 72 },
        { nome: 'Veglio di Creta', altri: ['statua', 'fiumi infernali', 'Flegetonte', 'Cocito'], chi: 'la statua dalle cui lacrime nascono i fiumi', da: 103, a: 120 },
      ],
    },
    { // 15
      argomento: 'Dante incontra Brunetto Latini, suo maestro, che gli predice l’ostilità dei fiorentini.',
      temi: ['sodomia', 'omosessualità', 'maestro', 'insegnamento', 'gratitudine', 'fama', 'esilio', 'profezia'],
      voci: [
        { nome: 'Brunetto Latini', chi: 'il maestro di Dante', da: 28, a: 42 },
        { nome: 'Profezia di Brunetto', altri: ['esilio di Dante'], chi: 'i fiorentini gli saranno nemici', da: 64, a: 75 },
        { nome: 'Prisciano, Francesco d’Accorso e Andrea de’ Mozzi', altri: ['Andrea dei Mozzi'], chi: 'gli altri letterati e chierici della schiera', da: 109, a: 114 },
      ],
    },
    { // 16
      argomento: 'Tre nobili fiorentini chiedono notizie della città. Dante denuncia la gente nuova e i guadagni improvvisi.',
      temi: ['Firenze', 'decadenza', 'ricchezza', 'cortesia', 'politica', 'sodomia'],
      voci: [
        { nome: 'Guido Guerra, Tegghiaio Aldobrandi e Iacopo Rusticucci', altri: ['Rusticucci'], chi: 'i tre fiorentini che girano in cerchio', da: 37, a: 45 },
        { nome: 'Gente nuova di Firenze', altri: ['decadenza di Firenze'], chi: 'l’accusa ai nuovi ricchi', da: 73, a: 75 },
        { nome: 'Gerione', altri: ['corda'], chi: 'sale dal burrone, richiamato dalla corda', da: 106, a: 117 },
      ],
    },
    { // 17
      argomento: 'Dante vede gli usurai, poi scende nel burrone in groppa a Gerione, simbolo della frode.',
      temi: ['frode', 'inganno', 'usura', 'paura', 'volo'],
      voci: [
        { nome: 'Gerione', chi: 'la fiera dal volto d’uomo giusto', da: 1, a: 27 },
        { nome: 'Reginaldo degli Scrovegni', altri: ['Scrovegni', 'usurai', 'Vitaliano', 'Padova'], chi: 'riconoscibile solo dallo stemma con la scrofa', da: 64, a: 75 },
        { nome: 'Fetonte e Icaro', altri: ['Dedalo'], chi: 'i due voli finiti male', da: 106, a: 117 },
      ],
    },
    { // 18
      argomento: 'Nelle prime due bolge ruffiani e seduttori sono frustati dai diavoli e gli adulatori stanno nello sterco.',
      temi: ['inganno', 'seduzione', 'prostituzione', 'adulazione', 'lusinga'],
      voci: [
        { nome: 'Venedico Caccianemico', altri: ['Ghisolabella', 'ruffiani'], chi: 'vendette la sorella', da: 49, a: 66 },
        { nome: 'Giasone', altri: ['Isifile', 'Medea', 'Argonauti', 'seduttori'], chi: 'l’eroe che ingannò Isifile e Medea', da: 85, a: 96 },
        { nome: 'Alessio Interminelli', altri: ['adulatori'], chi: 'un lucchese immerso nello sterco', da: 121, a: 126 },
        { nome: 'Taide', chi: 'la cortigiana di una commedia latina', da: 133, a: 136 },
      ],
    },
    { // 19
      argomento: 'I papi simoniaci sono conficcati a testa in giù. Dante attacca la Chiesa che fa commercio delle cose sacre.',
      temi: ['simonia', 'Chiesa', 'corruzione', 'papato', 'denaro', 'potere temporale'],
      voci: [
        { nome: 'Simon Mago', altri: ['simonia'], chi: 'da lui prende nome la simonia', da: 1, a: 6 },
        { nome: 'Niccolò III', altri: ['Giovanni Gaetano Orsini', 'Orsini', 'papa'], chi: 'non dice il nome, ma che era «figliuol de l’orsa»', da: 67, a: 72 },
        { nome: 'Bonifacio VIII', altri: ['papa'], chi: 'atteso nella stessa buca', da: 52, a: 57 },
        { nome: 'Clemente V', altri: ['papa'], chi: 'non è nominato: è il pastore che verrà da ponente', da: 82, a: 90 },
        { nome: 'Donazione di Costantino', altri: ['Costantino'], chi: 'l’origine della ricchezza dei papi', da: 115, a: 117 },
      ],
    },
    { // 20
      argomento: 'Gli indovini camminano con la testa girata all’indietro. Virgilio racconta l’origine di Mantova.',
      temi: ['magia', 'futuro', 'indovini', 'astrologia', 'pietà'],
      voci: [
        { nome: 'Anfiarao', altri: ['indovini'], chi: 'il re inghiottito dalla terra', da: 31, a: 39 },
        { nome: 'Tiresia e Arunte', altri: ['Aronta'], chi: 'due indovini antichi', da: 40, a: 51 },
        { nome: 'Manto', altri: ['Mantova', 'Mincio', 'lago di Garda'], chi: 'l’indovina da cui Mantova prende nome', da: 55, a: 102 },
        { nome: 'Michele Scotto e Guido Bonatti', altri: ['Asdente', 'astrologi'], chi: 'maghi e astrologi del Duecento', da: 115, a: 123 },
      ],
    },
    { // 21
      argomento: 'Nella pece bollente stanno i barattieri. I diavoli Malebranche offrono a Dante una scorta poco affidabile.',
      temi: ['corruzione', 'baratteria', 'tangenti', 'politica', 'comico', 'diavoli', 'inganno'],
      voci: [
        { nome: 'Pece bollente', altri: ['Arsenale di Venezia', 'Venezia', 'barattieri'], chi: 'il paragone con l’arsenale', da: 7, a: 21 },
        { nome: 'Malacoda e i Malebranche', altri: ['diavoli'], chi: 'il capo dei diavoli tratta con Virgilio', da: 76, a: 87 },
        { nome: 'Barbariccia, Alichino e Calcabrina', altri: ['Ciriatto', 'Rubicante', 'Cagnazzo', 'Libicocco', 'Farfarello'], chi: 'i dieci diavoli della scorta', da: 118, a: 126 },
      ],
    },
    { // 22
      argomento: 'Un barattiere inganna i diavoli e si rituffa nella pece; due di loro cadono dentro litigando.',
      temi: ['corruzione', 'astuzia', 'inganno', 'comico', 'beffa'],
      voci: [
        { nome: 'Ciampolo di Navarra', chi: 'il testo non dà il nome, che viene dai commentatori', da: 46, a: 54 },
        { nome: 'Frate Gomita e Michele Zanche', altri: ['Sardegna'], chi: 'due barattieri di Sardegna', da: 79, a: 90 },
      ],
    },
    { // 23
      argomento: 'In fuga dai diavoli, i poeti trovano gli ipocriti, curvi sotto cappe di piombo dorate.',
      temi: ['ipocrisia', 'apparenza', 'fuga', 'Chiesa'],
      voci: [
        { nome: 'Ipocriti', altri: ['cappe di piombo'], chi: 'dorate fuori, di piombo dentro', da: 58, a: 69 },
        { nome: 'Catalano e Loderingo', altri: ['frati godenti', 'Bologna'], chi: 'due frati che governarono Firenze', da: 103, a: 108 },
        { nome: 'Caifa', altri: ['Caifas', 'Anna', 'farisei', 'sommo sacerdote'], chi: 'non è nominato: è crocifisso a terra e calpestato', da: 115, a: 123 },
      ],
    },
    { // 24
      argomento: 'Tra i serpenti i ladri si inceneriscono e rinascono. Vanni Fucci predice a Dante la sconfitta dei Bianchi.',
      temi: ['furto', 'ladri', 'metamorfosi', 'fatica', 'profezia', 'vendetta'],
      voci: [
        { nome: 'Vanni Fucci', altri: ['Pistoia', 'ladri'], chi: 'il ladro di Pistoia', da: 124, a: 144 },
        { nome: 'Fenice', chi: 'il paragone con l’uccello che rinasce', da: 106, a: 111 },
        { nome: 'Profezia di Vanni Fucci', altri: ['Moroello Malaspina'], chi: 'la sconfitta dei Bianchi', da: 142, a: 151 },
      ],
    },
    { // 25
      argomento: 'Uomini e serpenti si scambiano la forma davanti agli occhi di Dante.',
      temi: ['metamorfosi', 'furto', 'identità', 'bestemmia', 'poesia antica'],
      voci: [
        { nome: 'Caco', altri: ['centauro', 'Ercole'], chi: 'il centauro ladro di buoi', da: 25, a: 33 },
        { nome: 'Agnello, Buoso, Cianfa e Puccio Sciancato', altri: ['Brunelleschi', 'Francesco Cavalcanti', 'ladri fiorentini'], chi: 'i ladri fiorentini che si trasformano', da: 43, a: 51 },
        { nome: 'Lucano e Ovidio', altri: ['metamorfosi', 'Cadmo', 'Aretusa'], chi: 'Dante sfida i poeti antichi', da: 94, a: 102 },
      ],
    },
    { // 26
      argomento: 'Avvolto in una fiamma, Ulisse racconta l’ultimo viaggio oltre le colonne d’Ercole.',
      temi: ['conoscenza', 'viaggio', 'curiosità', 'frode', 'limite', 'mare', 'Firenze'],
      voci: [
        { nome: 'Invettiva contro Firenze', chi: 'l’ironia sulla fama della città', da: 1, a: 12 },
        { nome: 'Ulisse e Diomede', altri: ['cavallo di Troia', 'Odisseo'], chi: 'le colpe comuni ai due greci', da: 55, a: 63 },
        { nome: 'Ultimo viaggio di Ulisse', altri: ['Odisseo', 'colonne d’Ercole', 'folle volo'], chi: 'il racconto fino al naufragio', da: 88, a: 142 },
      ],
    },
    { // 27
      argomento: 'Guido da Montefeltro racconta come un papa lo convinse a dare un consiglio fraudolento.',
      temi: ['frode', 'consiglio', 'pentimento', 'assoluzione', 'papato', 'Romagna', 'guerra'],
      voci: [
        { nome: 'Romagna', altri: ['Ravenna', 'Rimini', 'Malatesta', 'da Polenta'], chi: 'lo stato delle città di Romagna', da: 40, a: 54 },
        { nome: 'Guido da Montefeltro', chi: 'non dice il nome: fu condottiero e poi francescano', da: 67, a: 105 },
        { nome: 'Bonifacio VIII', altri: ['Palestrina', 'papa'], chi: 'il papa che chiede il consiglio, non nominato', da: 85, a: 111 },
        { nome: 'San Francesco e il diavolo', altri: ['diavolo loico'], chi: 'la disputa per l’anima di Guido', da: 112, a: 123 },
      ],
    },
    { // 28
      argomento: 'Chi divise in vita è diviso nel corpo. Bertran de Born regge la propria testa e nomina il contrapasso.',
      temi: ['discordia', 'divisione', 'guerra', 'religione', 'contrappasso'],
      voci: [
        { nome: 'Maometto e Alì', altri: ['Islam'], chi: 'tra i seminatori di discordia, secondo una visione medievale', da: 31, a: 39 },
        { nome: 'Fra Dolcino', altri: ['eretico'], chi: 'l’avvertimento al predicatore ancora vivo', da: 55, a: 60 },
        { nome: 'Pier da Medicina', altri: ['Fano', 'Malatestino'], chi: 'predice un tradimento a Fano', da: 73, a: 81 },
        { nome: 'Curione', altri: ['Cesare', 'Rubicone'], chi: 'spinse Cesare alla guerra civile', da: 100, a: 102 },
        { nome: 'Mosca dei Lamberti', altri: ['Buondelmonti', 'guelfi e ghibellini'], chi: 'la frase che accese le lotte di Firenze', da: 106, a: 114 },
        { nome: 'Bertran de Born', altri: ['Bertram dal Bornio', 'contrappasso'], chi: 'il trovatore con la testa in mano', da: 133, a: 142 },
      ],
    },
    { // 29
      argomento: 'Dante pensa a un parente ucciso e non vendicato. Nell’ultima bolgia i falsari sono coperti di piaghe.',
      temi: ['falsari', 'alchimia', 'malattia', 'vendetta', 'famiglia'],
      voci: [
        { nome: 'Geri del Bello', altri: ['parente di Dante', 'vendetta'], chi: 'il cugino del padre di Dante', da: 25, a: 36 },
        { nome: 'Griffolino d’Arezzo', altri: ['alchimisti'], chi: 'racconta la sua morte; il nome viene dai commentatori', da: 109, a: 120 },
        { nome: 'Capocchio', altri: ['alchimisti', 'Siena'], chi: 'falsò i metalli con l’alchimia', da: 136, a: 139 },
      ],
    },
    { // 30
      argomento: 'Rabbia, idropisia e febbre tormentano chi falsò persone, monete e parole. Maestro Adamo litiga con Sinone.',
      temi: ['falsari', 'moneta', 'denaro', 'malattia', 'lite', 'menzogna', 'vergogna'],
      voci: [
        { nome: 'Gianni Schicchi', altri: ['Buoso Donati'], chi: 'si finse un altro per dettarne il testamento', da: 31, a: 45 },
        { nome: 'Mirra', chi: 'si finse un’altra per unirsi al padre', da: 37, a: 42 },
        { nome: 'Maestro Adamo', altri: ['fiorino', 'conti Guidi', 'Casentino'], chi: 'falsò il fiorino di Firenze', da: 61, a: 90 },
        { nome: 'Sinone e la moglie di Putifarre', altri: ['Giuseppe', 'cavallo di Troia', 'greco'], chi: 'i due bugiardi con la febbre', da: 97, a: 99 },
      ],
    },
    { // 31
      argomento: 'Intorno all’ultimo pozzo stanno i giganti. Anteo posa i due poeti sul fondo dell’inferno.',
      temi: ['superbia', 'ribellione', 'forza', 'torri', 'lingua'],
      voci: [
        { nome: 'Nembrot', altri: ['torre di Babele', 'Babele'], chi: 'parla una lingua che nessuno capisce', da: 67, a: 81 },
        { nome: 'Fialte e Briareo', chi: 'i giganti che combatterono gli dèi', da: 94, a: 102 },
        { nome: 'Anteo', altri: ['Garisenda'], chi: 'il gigante che aiuta i poeti', da: 112, a: 145 },
      ],
    },
    { // 32
      argomento: 'Nel lago ghiacciato di Cocito stanno i traditori dei parenti e della patria.',
      temi: ['tradimento', 'ghiaccio', 'patria', 'famiglia', 'odio'],
      voci: [
        { nome: 'Alessandro e Napoleone degli Alberti', altri: ['fratelli Alberti'], chi: 'due fratelli che si uccisero, indicati dal luogo', da: 55, a: 60 },
        { nome: 'Camicione dei Pazzi', altri: ['Mordret', 'Sassolo Mascheroni'], chi: 'traditore di un parente', da: 67, a: 69 },
        { nome: 'Bocca degli Abati', altri: ['Montaperti'], chi: 'tradì i fiorentini a Montaperti', da: 79, a: 108 },
        { nome: 'Buoso da Duera, Ganellone e Tebaldello', altri: ['Gano di Maganza'], chi: 'altri traditori della patria', da: 115, a: 123 },
      ],
    },
    { // 33
      argomento: 'Il conte Ugolino racconta la morte per fame con i figli. Nella Tolomea le anime scendono prima che il corpo muoia.',
      temi: ['tradimento', 'fame', 'figli', 'crudeltà', 'Pisa', 'odio', 'ospitalità'],
      voci: [
        { nome: 'Conte Ugolino della Gherardesca', altri: ['arcivescovo Ruggieri', 'Anselmuccio', 'Gaddo'], chi: 'chiuso nella torre con figli e nipoti', da: 13, a: 75 },
        { nome: 'Invettiva contro Pisa', altri: ['Pisa'], chi: 'la maledizione alla città', da: 79, a: 90 },
        { nome: 'Frate Alberigo dei Manfredi', altri: ['Faenza'], chi: 'uccise i parenti a un banchetto', da: 118, a: 135 },
        { nome: 'Branca Doria', altri: ['Genova'], chi: 'la sua anima è già qui, ma il corpo sembra vivo', da: 139, a: 150 },
      ],
    },
    { // 34
      argomento: 'Lucifero sta al centro della Terra e mastica tre traditori. I poeti gli scendono addosso e tornano a vedere le stelle.',
      temi: ['male', 'tradimento', 'superbia', 'centro della Terra', 'Chiesa e Impero', 'stelle'],
      voci: [
        { nome: 'Lucifero', altri: ['Satana', 'Belzebù', 'diavolo', 'Dite'], chi: 'il re dell’inferno, con tre facce', da: 28, a: 54 },
        { nome: 'Giuda, Bruto e Cassio', altri: ['Giuda Iscariota'], chi: 'i tre nelle bocche di Lucifero', da: 61, a: 66 },
        { nome: 'Centro della Terra', altri: ['gravità', 'Purgatorio'], chi: 'perché tutto si capovolge', da: 109, a: 126 },
        { nome: 'Stelle', altri: ['uscita dall’inferno'], chi: 'l’ultimo verso della cantica', da: 139, a: 139 },
      ],
    },
  ],
  purgatorio: [
    { // 1
      argomento: 'Sulla spiaggia del Purgatorio Dante rivede il cielo. Catone, custode del monte, gli fa lavare il viso.',
      temi: ['libertà', 'speranza', 'umiltà', 'alba', 'rinascita', 'invocazione alle Muse'],
      voci: [
        { nome: 'Quattro stelle', altri: ['virtù cardinali', 'croce del sud'], chi: 'viste solo dai primi uomini', da: 22, a: 27 },
        { nome: 'Catone Uticense', altri: ['Catone l’Uticense', 'suicidio'], chi: 'non è nominato: si uccise per la libertà', da: 31, a: 75 },
        { nome: 'Marzia', altri: ['moglie di Catone'], chi: 'la moglie rimasta nel Limbo', da: 85, a: 90 },
        { nome: 'Giunco', altri: ['umiltà'], chi: 'la pianta che ricresce subito', da: 94, a: 105 },
      ],
    },
    { // 2
      argomento: 'Un angelo porta le anime su una barca. Dante riconosce l’amico musico Casella, che canta per lui.',
      temi: ['amicizia', 'musica', 'canto', 'nostalgia', 'speranza'],
      voci: [
        { nome: 'Angelo nocchiero', altri: ['barca delle anime'], chi: 'la barca spinta dalle ali', da: 43, a: 51 },
        { nome: 'Casella', altri: ['musico', 'musica'], chi: 'l’amico che canta una canzone di Dante', da: 76, a: 117 },
      ],
    },
    { // 3
      argomento: 'Virgilio riconosce i limiti della ragione. Manfredi racconta la morte in battaglia e il perdono di Dio.',
      temi: ['ragione', 'fede', 'perdono', 'misericordia', 'scomunica', 'corpo', 'ombra'],
      voci: [
        { nome: 'Limite della ragione', altri: ['quia', 'fede'], chi: 'ciò che la ragione non può capire', da: 37, a: 45 },
        { nome: 'Manfredi di Svevia', altri: ['Costanza', 'scomunicati', 'Benevento'], chi: 'il re scomunicato, salvo per il pentimento', da: 106, a: 145 },
      ],
    },
    { // 4
      argomento: 'La salita è dura. Belacqua, seduto all’ombra, prende in giro Dante per la sua fretta.',
      temi: ['pigrizia', 'attesa', 'ironia', 'amicizia', 'fatica', 'sole'],
      voci: [
        { nome: 'Belacqua', altri: ['pigri'], chi: 'l’amico pigro', da: 106, a: 139 },
        { nome: 'Corso del sole', altri: ['emisfero', 'Gerusalemme'], chi: 'perché il sole sta a sinistra', da: 61, a: 78 },
      ],
    },
    { // 5
      argomento: 'Tre anime morte di morte violenta raccontano la fine: l’ultima è la Pia.',
      temi: ['morte violenta', 'pentimento', 'guerra', 'femminicidio', 'corpo', 'memoria'],
      voci: [
        { nome: 'Iacopo del Cassero', altri: ['Fano', 'Azzo d’Este'], chi: 'non dice il nome: fu ucciso presso Padova', da: 67, a: 84 },
        { nome: 'Buonconte da Montefeltro', altri: ['Campaldino', 'Bonconte'], chi: 'salvo per una lacrima, perse il corpo nell’Arno', da: 88, a: 129 },
        { nome: 'Pia de’ Tolomei', altri: ['Pia dei Tolomei', 'Siena', 'Maremma'], chi: 'chiede di essere ricordata', da: 133, a: 136 },
      ],
    },
    { // 6
      argomento: 'L’abbraccio tra Virgilio e Sordello, entrambi mantovani, apre l’invettiva contro l’Italia divisa.',
      temi: ['patria', 'politica', 'Italia', 'Impero', 'preghiera', 'Firenze', 'discordia'],
      voci: [
        { nome: 'Sordello da Goito', altri: ['Mantova', 'trovatore'], chi: 'il poeta mantovano', da: 73, a: 75 },
        { nome: 'Invettiva contro l’Italia', altri: ['Italia', 'serva Italia', 'Giustiniano'], chi: 'il lamento sull’Italia senza guida', da: 76, a: 96 },
        { nome: 'Alberto d’Asburgo', altri: ['Alberto tedesco', 'Montecchi e Capuleti', 'imperatore'], chi: 'l’imperatore che trascura l’Italia', da: 97, a: 126 },
        { nome: 'Ironia su Firenze', chi: 'la città che cambia leggi in continuazione', da: 127, a: 151 },
      ],
    },
    { // 7
      argomento: 'In una valletta fiorita aspettano i principi che trascurarono l’anima per il governo.',
      temi: ['politica', 're', 'governo', 'eredità', 'attesa', 'natura'],
      voci: [
        { nome: 'Rodolfo d’Asburgo e Ottocaro di Boemia', altri: ['imperatore'], chi: 'i due rivali ora vicini', da: 94, a: 105 },
        { nome: 'Filippo III l’Ardito ed Enrico di Navarra', altri: ['re di Francia', 'Filippo il Bello'], chi: 'indicati dall’aspetto: padre e suocero di Filippo il Bello', da: 103, a: 111 },
        { nome: 'Pietro III d’Aragona e Carlo I d’Angiò', altri: ['Carlo d’Angiò'], chi: 'indicati dall’aspetto: «membruto» e dal «maschio naso»', da: 112, a: 117 },
        { nome: 'Enrico III d’Inghilterra', altri: ['Arrigo d’Inghilterra'], chi: 'il re dalla vita semplice', da: 130, a: 132 },
      ],
    },
    { // 8
      argomento: 'Al tramonto due angeli difendono la valletta dal serpente. Dante incontra Nino Visconti e Corrado Malaspina.',
      temi: ['nostalgia', 'sera', 'tentazione', 'amicizia', 'vedovanza', 'ospitalità'],
      voci: [
        { nome: 'Ora del tramonto', altri: ['nostalgia', 'naviganti'], chi: 'i versi sul desiderio di casa', da: 1, a: 6 },
        { nome: 'Angeli e serpente', chi: 'la difesa con le spade spuntate', da: 25, a: 36 },
        { nome: 'Nino Visconti', altri: ['Giovanna', 'Beatrice d’Este', 'Sardegna'], chi: 'parla della figlia e della vedova', da: 52, a: 81 },
        { nome: 'Corrado Malaspina', altri: ['Currado Malaspina', 'Lunigiana'], chi: 'la famiglia che ospiterà Dante in esilio', da: 118, a: 139 },
      ],
    },
    { // 9
      argomento: 'Dante sogna un’aquila che lo solleva. Un angelo gli incide sette P sulla fronte e apre la porta del Purgatorio.',
      temi: ['sogno', 'confessione', 'penitenza', 'soglia', 'chiavi', 'peccati capitali'],
      voci: [
        { nome: 'Sogno dell’aquila', altri: ['Ganimede'], chi: 'il sogno dell’alba', da: 19, a: 33 },
        { nome: 'Santa Lucia', chi: 'porta Dante addormentato fino alla porta', da: 55, a: 66 },
        { nome: 'Angelo portiere', altri: ['tre gradini', 'confessione'], chi: 'la porta e i tre gradini', da: 76, a: 108 },
        { nome: 'Sette P', altri: ['peccati capitali'], chi: 'i segni sulla fronte', da: 112, a: 114 },
      ],
    },
    { // 10
      argomento: 'Sculture meravigliose mostrano esempi di umiltà. I superbi avanzano piegati sotto i massi.',
      temi: ['umiltà', 'superbia', 'arte', 'scultura', 'giustizia'],
      voci: [
        { nome: 'Annunciazione', altri: ['Maria', 'arcangelo Gabriele'], chi: 'la prima scultura', da: 34, a: 45 },
        { nome: 'Re Davide', altri: ['Micol', 'arca'], chi: 'danza davanti all’arca', da: 64, a: 69 },
        { nome: 'Traiano e la vedova', altri: ['imperatore'], chi: 'l’imperatore che si ferma a fare giustizia', da: 76, a: 93 },
        { nome: 'Superbi', altri: ['massi'], chi: 'piegati come le figure che reggono i soffitti', da: 130, a: 139 },
      ],
    },
    { // 11
      argomento: 'I superbi recitano il Padre nostro. Oderisi spiega quanto dura poco la gloria degli artisti.',
      temi: ['superbia', 'fama', 'gloria', 'arte', 'pittura', 'poesia', 'preghiera'],
      voci: [
        { nome: 'Padre nostro', altri: ['preghiera'], chi: 'la preghiera riscritta da Dante', da: 1, a: 24 },
        { nome: 'Omberto Aldobrandeschi', chi: 'punito per l’orgoglio di famiglia', da: 58, a: 72 },
        { nome: 'Oderisi da Gubbio', altri: ['Franco Bolognese', 'miniatori'], chi: 'il miniatore', da: 79, a: 93 },
        { nome: 'Cimabue e Giotto', altri: ['pittura', 'Guido Cavalcanti', 'Guinizelli'], chi: 'la fama passa da uno all’altro', da: 94, a: 102 },
        { nome: 'Provenzan Salvani', altri: ['Siena'], chi: 'chiese l’elemosina per salvare un amico', da: 121, a: 142 },
      ],
    },
    { // 12
      argomento: 'Sul pavimento sono scolpiti esempi di superbia punita. Un angelo cancella la prima P.',
      temi: ['superbia', 'arte', 'umiltà', 'castigo', 'scultura'],
      voci: [
        { nome: 'Superbia punita: Lucifero, Nembrot, Niobe', altri: ['Saul', 'Troia', 'Niobe', 'Oloferne', 'Ciro'], chi: 'le figure scolpite sotto i piedi', da: 25, a: 63 },
        { nome: 'Aracne', altri: ['Aragne'], chi: 'la tessitrice trasformata in ragno', da: 43, a: 45 },
        { nome: 'Angelo dell’umiltà', chi: 'la creatura bella che cancella la P', da: 88, a: 99 },
      ],
    },
    { // 13
      argomento: 'Gli invidiosi siedono con gli occhi cuciti. Sapia da Siena confessa la gioia per la sconfitta dei suoi.',
      temi: ['invidia', 'carità', 'occhi', 'malevolenza', 'cecità'],
      voci: [
        { nome: 'Invidiosi', altri: ['occhi cuciti'], chi: 'le palpebre cucite con il filo di ferro', da: 70, a: 72 },
        { nome: 'Sapia Salvani', altri: ['Siena', 'Colle', 'Pier Pettinaio'], chi: 'la senese invidiosa', da: 109, a: 129 },
      ],
    },
    { // 14
      argomento: 'Due nobili di Romagna lamentano la rovina morale della Toscana e della loro terra.',
      temi: ['invidia', 'decadenza', 'politica', 'cortesia', 'Toscana', 'Romagna'],
      voci: [
        { nome: 'Valle dell’Arno', altri: ['Arno', 'Toscana'], chi: 'le città del fiume paragonate a bestie', da: 16, a: 57 },
        { nome: 'Guido del Duca e Rinieri da Calboli', altri: ['Fulcieri da Calboli', 'Romagna'], chi: 'i due romagnoli', da: 79, a: 93 },
        { nome: 'Caino e Aglauro', chi: 'voci di invidia punita', da: 133, a: 144 },
      ],
    },
    { // 15
      argomento: 'Virgilio spiega che l’amore cresce se condiviso. Dante vede in visione esempi di mitezza.',
      temi: ['carità', 'amore', 'condivisione', 'beni', 'mitezza', 'perdono', 'luce'],
      voci: [
        { nome: 'Beni condivisi', altri: ['carità', 'amore'], chi: 'perché il bene di Dio aumenta con chi lo ama', da: 61, a: 81 },
        { nome: 'Santo Stefano', chi: 'non è nominato: perdona chi lo lapida', da: 106, a: 114 },
        { nome: 'Pisistrato', altri: ['Maria e Gesù nel tempio'], chi: 'esempi di mansuetudine', da: 91, a: 108 },
      ],
    },
    { // 16
      argomento: 'Nel fumo degli iracondi Marco Lombardo spiega il libero arbitrio e la confusione tra Chiesa e Impero.',
      temi: ['libero arbitrio', 'libertà', 'politica', 'ira', 'Chiesa e Impero', 'stelle', 'leggi', 'educazione'],
      voci: [
        { nome: 'Marco Lombardo', chi: 'l’uomo di corte che risponde a Dante', da: 46, a: 48 },
        { nome: 'Libero arbitrio', altri: ['influsso delle stelle'], chi: 'la causa del male è negli uomini', da: 73, a: 84 },
        { nome: 'Teoria dei due soli', altri: ['Papa e imperatore', 'Chiesa e Impero'], chi: 'i due poteri di Roma', da: 106, a: 114 },
      ],
    },
    { // 17
      argomento: 'Virgilio spiega che ogni azione nasce dall’amore e come è ordinato il Purgatorio.',
      temi: ['amore', 'ordine del Purgatorio', 'ira', 'immaginazione', 'struttura', 'accidia'],
      voci: [
        { nome: 'Ira punita: Procne, Aman e Amata', altri: ['Procne', 'Lavinia'], chi: 'tre visioni di ira', da: 19, a: 39 },
        { nome: 'Ordinamento del Purgatorio', altri: ['struttura', 'teoria dell’amore'], chi: 'tutto dipende da come si ama', da: 91, a: 139 },
      ],
    },
    { // 18
      argomento: 'Virgilio distingue amore e libertà. Gli accidiosi corrono per recuperare il tempo perduto.',
      temi: ['amore', 'libertà', 'desiderio', 'accidia', 'pigrizia', 'fretta'],
      voci: [
        { nome: 'Natura dell’amore', altri: ['desiderio'], chi: 'come nasce l’amore', da: 19, a: 39 },
        { nome: 'Abate di San Zeno', altri: ['Verona', 'accidiosi'], chi: 'parla di corsa', da: 118, a: 129 },
      ],
    },
    { // 19
      argomento: 'Dante sogna una sirena. Tra gli avari, distesi a terra, incontra un papa convertito tardi.',
      temi: ['avarizia', 'sogno', 'tentazione', 'papato', 'conversione', 'seduzione'],
      voci: [
        { nome: 'Femmina balba', altri: ['sirena', 'Ulisse'], chi: 'la donna deforme che sembra bella', da: 7, a: 33 },
        { nome: 'Adriano V', altri: ['Ottobono Fieschi', 'papa'], chi: 'si presenta in latino, senza dire il nome', da: 97, a: 117 },
      ],
    },
    { // 20
      argomento: 'Ugo Capeto denuncia i delitti dei suoi discendenti, re di Francia. Il monte trema.',
      temi: ['avarizia', 'Francia', 'politica', 're', 'povertà', 'papato', 'violenza'],
      voci: [
        { nome: 'Lupa', altri: ['avarizia'], chi: 'l’invettiva contro l’avarizia', da: 10, a: 15 },
        { nome: 'Ugo Capeto', altri: ['Capetingi', 're di Francia'], chi: 'il capostipite dei re di Francia', da: 43, a: 63 },
        { nome: 'Carlo di Valois', altri: ['Firenze', 'Giuda'], chi: 'entrò a Firenze con il tradimento', da: 70, a: 78 },
        { nome: 'Bonifacio VIII', altri: ['schiaffo di Anagni', 'Filippo il Bello', 'Anagni', 'papa'], chi: 'la cattura del papa; il re è «novo Pilato»', da: 85, a: 93 },
      ],
    },
    { // 21
      argomento: 'Il monte ha tremato perché un’anima è libera: è il poeta Stazio, che riconosce in Virgilio il suo maestro.',
      temi: ['gratitudine', 'poesia', 'libertà', 'maestro', 'liberazione', 'terremoto'],
      voci: [
        { nome: 'Terremoto del Purgatorio', chi: 'perché il monte trema', da: 58, a: 75 },
        { nome: 'Stazio', altri: ['Tebaide', 'poeta latino'], chi: 'racconta la vita e l’amore per l’Eneide', da: 82, a: 102 },
        { nome: 'Incontro di Stazio e Virgilio', chi: 'Stazio scopre chi ha davanti', da: 124, a: 136 },
      ],
    },
    { // 22
      argomento: 'Stazio racconta che i versi di Virgilio lo resero poeta e cristiano.',
      temi: ['conversione', 'poesia', 'prodigalità', 'avarizia', 'amicizia', 'temperanza', 'fede'],
      voci: [
        { nome: 'Conversione di Stazio', altri: ['quarta egloga', 'Bucoliche'], chi: 'la luce portata alle spalle', da: 67, a: 90 },
        { nome: 'Albero rovesciato', altri: ['albero della cornice', 'temperanza'], chi: 'voci che lodano la sobrietà', da: 130, a: 154 },
        { nome: 'Terenzio, Plauto, Euripide e altri antichi', altri: ['Limbo', 'Antigone', 'Ismene'], chi: 'gli altri ospiti del Limbo', da: 97, a: 114 },
      ],
    },
    { // 23
      argomento: 'Tra i golosi ridotti a pelle e ossa Dante ritrova l’amico Forese Donati.',
      temi: ['gola', 'amicizia', 'magrezza', 'digiuno', 'matrimonio', 'preghiera', 'costumi'],
      voci: [
        { nome: 'Golosi del Purgatorio', altri: ['fame', 'omo'], chi: 'i volti scavati dalla fame', da: 31, a: 36 },
        { nome: 'Forese Donati', chi: 'l’amico riconosciuto dalla voce', da: 43, a: 63 },
        { nome: 'Nella Donati', altri: ['moglie di Forese', 'donne fiorentine'], chi: 'la moglie che prega per lui', da: 85, a: 111 },
      ],
    },
    { // 24
      argomento: 'Dante parla con Bonagiunta da Lucca del dolce stil novo; Forese predice la fine di Corso Donati.',
      temi: ['poesia', 'amore', 'stile', 'ispirazione', 'gola', 'profezia'],
      voci: [
        { nome: 'Piccarda Donati', chi: 'la sorella di Forese, già beata', da: 10, a: 18 },
        { nome: 'Martino IV', altri: ['papa', 'anguille di Bolsena'], chi: 'non è nominato: il papa goloso', da: 22, a: 24 },
        { nome: 'Bonagiunta da Lucca', altri: ['Orbicciani', 'Gentucca', 'Lucca'], chi: 'il rimatore lucchese', da: 43, a: 48 },
        { nome: 'Dolce stil novo', altri: ['stilnovo', 'Notaro', 'Guittone d’Arezzo', 'Iacopo da Lentini'], chi: 'la poesia dettata da Amore', da: 52, a: 66 },
        { nome: 'Corso Donati', chi: 'non è nominato: il capo dei Neri trascinato all’inferno', da: 82, a: 90 },
      ],
    },
    { // 25
      argomento: 'Stazio spiega come si forma l’uomo e come le anime conservano un corpo d’aria.',
      temi: ['anima', 'corpo', 'nascita', 'embrione', 'generazione', 'filosofia', 'scienza', 'castità'],
      voci: [
        { nome: 'Generazione dell’uomo', altri: ['feto', 'embrione'], chi: 'dal sangue all’anima razionale', da: 37, a: 78 },
        { nome: 'Averroè', altri: ['intelletto possibile'], chi: 'l’errore del «più savio» di Dante, non nominato', da: 61, a: 66 },
        { nome: 'Corpo aereo', altri: ['ombre'], chi: 'perché le ombre si vedono e soffrono', da: 79, a: 108 },
      ],
    },
    { // 26
      argomento: 'Nel fuoco dei lussuriosi Dante incontra il padre della sua poesia, Guido Guinizelli, e Arnaut Daniel.',
      temi: ['lussuria', 'amore', 'poesia', 'padre', 'fuoco', 'omosessualità', 'occitano'],
      voci: [
        { nome: 'Guido Guinizelli', altri: ['stilnovo', 'Bologna'], chi: 'Dante lo chiama padre', da: 91, a: 111 },
        { nome: 'Arnaut Daniel', altri: ['Arnaldo Daniello', 'trovatore', 'provenzale'], chi: 'risponde nella sua lingua', da: 139, a: 148 },
        { nome: 'Pasifae', altri: ['Sodoma e Gomorra'], chi: 'le grida delle due schiere', da: 40, a: 42 },
      ],
    },
    { // 27
      argomento: 'Per raggiungere Beatrice Dante attraversa il fuoco. Virgilio gli dice addio.',
      temi: ['paura', 'fuoco', 'coraggio', 'libertà', 'addio', 'maturità', 'sogno'],
      voci: [
        { nome: 'Muro di fuoco', chi: 'Dante passa solo sentendo il nome di Beatrice', da: 49, a: 54 },
        { nome: 'Lia e Rachele', altri: ['sogno di Lia', 'vita attiva e contemplativa'], chi: 'la vita attiva e la contemplativa', da: 97, a: 108 },
        { nome: 'Congedo di Virgilio', altri: ['addio di Virgilio'], chi: 'le ultime parole del maestro', da: 127, a: 142 },
      ],
    },
    { // 28
      argomento: 'Nella foresta del Paradiso terrestre Dante incontra Matelda, che canta e raccoglie fiori.',
      temi: ['natura', 'innocenza', 'primavera', 'Eden', 'età dell’oro', 'acqua'],
      voci: [
        { nome: 'Matelda', chi: 'il nome arriva solo alla fine della cantica', da: 40, a: 72 },
        { nome: 'Letè ed Eunoè', altri: ['fiumi dell’Eden'], chi: 'i due fiumi e i loro effetti', da: 130, a: 138 },
        { nome: 'Età dell’oro', altri: ['Parnaso'], chi: 'ciò che i poeti antichi forse sognarono', da: 139, a: 148 },
      ],
    },
    { // 29
      argomento: 'Una processione solenne attraversa il giardino: candelabri, vegliardi e un carro tirato da un grifone.',
      temi: ['allegoria', 'Chiesa', 'Bibbia', 'virtù', 'processione'],
      voci: [
        { nome: 'Carro e grifone', altri: ['Chiesa', 'Cristo'], chi: 'il carro tirato dalla fiera di due nature', da: 106, a: 117 },
        { nome: 'Ventiquattro anziani', altri: ['Antico Testamento', 'libri della Bibbia'], chi: 'i vecchi coronati di gigli', da: 82, a: 84 },
        { nome: 'Quattro animali', altri: ['evangelisti', 'Marco Matteo Luca Giovanni'], chi: 'gli evangelisti, non nominati', da: 91, a: 105 },
        { nome: 'San Paolo e san Luca', altri: ['San Paolo', 'Luca'], chi: 'non sono nominati: uno porta la spada', da: 133, a: 144 },
      ],
    },
    { // 30
      argomento: 'Appare Beatrice e Virgilio non c’è più. Lei chiama Dante per nome e lo rimprovera.',
      temi: ['amore', 'pianto', 'rimprovero', 'addio', 'colpa', 'ritorno'],
      voci: [
        { nome: 'Apparizione di Beatrice', chi: 'velata di bianco', da: 31, a: 48 },
        { nome: 'Scomparsa di Virgilio', altri: ['addio di Virgilio'], chi: 'Dante si volta e non lo trova', da: 49, a: 54 },
        { nome: 'Dante nominato', altri: ['nome di Dante'], chi: 'l’unica volta che il nome compare', da: 55, a: 57 },
        { nome: 'Accuse di Beatrice', altri: ['Vita nuova'], chi: 'il traviamento dopo la morte di lei', da: 115, a: 141 },
      ],
    },
    { // 31
      argomento: 'Dante confessa in lacrime, è immerso nel Letè e vede gli occhi di Beatrice.',
      temi: ['confessione', 'pentimento', 'vergogna', 'purificazione', 'occhi'],
      voci: [
        { nome: 'Confessione di Dante', chi: 'le cose presenti lo distrassero', da: 34, a: 36 },
        { nome: 'Immersione nel Letè', altri: ['Matelda'], chi: 'l’acqua che toglie il ricordo della colpa', da: 100, a: 105 },
        { nome: 'Occhi di Beatrice', altri: ['grifone'], chi: 'il grifone riflesso negli occhi', da: 118, a: 126 },
      ],
    },
    { // 32
      argomento: 'Il carro della Chiesa subisce assalti e diventa un mostro. Una prostituta e un gigante lo portano via.',
      temi: ['Chiesa', 'corruzione', 'allegoria', 'storia', 'papato', 'Avignone'],
      voci: [
        { nome: 'Albero della conoscenza', altri: ['Adamo', 'pianta spoglia'], chi: 'la pianta che rifiorisce', da: 37, a: 45 },
        { nome: 'Trasformazioni del carro', altri: ['aquila', 'volpe', 'drago', 'Costantino'], chi: 'la storia della Chiesa in figure', da: 112, a: 153 },
        { nome: 'Prostituta e gigante', altri: ['Filippo il Bello', 'cattività avignonese', 'Curia'], chi: 'non sono nominati: la Curia corrotta e il re di Francia', da: 148, a: 160 },
      ],
    },
    { // 33
      argomento: 'Beatrice annuncia un liberatore misterioso. Dante beve dall’Eunoè ed è pronto a salire.',
      temi: ['profezia', 'missione', 'purificazione', 'enigma', 'stelle'],
      voci: [
        { nome: 'Cinquecento diece e cinque', altri: ['DXV', 'profezia'], chi: 'il liberatore: l’identità è discussa', da: 43, a: 45 },
        { nome: 'Eunoè', altri: ['Matelda'], chi: 'l’acqua che ravviva il bene', da: 127, a: 132 },
        { nome: 'Salita alle stelle', chi: 'l’ultimo verso della cantica', da: 145, a: 145 },
      ],
    },
  ],
  paradiso: [
    { // 1
      argomento: 'Dante invoca Apollo e sale al cielo con Beatrice, che gli spiega l’ordine dell’universo.',
      temi: ['ascesa', 'luce', 'ordine', 'universo', 'invocazione', 'ispirazione'],
      voci: [
        { nome: 'Apollo', altri: ['Marsia', 'Parnaso'], chi: 'la preghiera per l’ultima cantica', da: 13, a: 33 },
        { nome: 'Trasumanare', altri: ['Glauco'], chi: 'andare oltre l’umano', da: 70, a: 72 },
        { nome: 'Ordine dell’universo', chi: 'tutto tende al proprio fine', da: 103, a: 123 },
      ],
    },
    { // 2
      argomento: 'Nel cielo della Luna Beatrice corregge l’idea di Dante sulle macchie lunari.',
      temi: ['scienza', 'Luna', 'esperimento', 'luce', 'lettori'],
      voci: [
        { nome: 'Avviso ai lettori', altri: ['barca'], chi: 'chi segue in una barca piccola torni indietro', da: 1, a: 18 },
        { nome: 'Macchie lunari', altri: ['Caino', 'Luna', 'esperimento degli specchi'], chi: 'la spiegazione di Beatrice', da: 49, a: 63 },
      ],
    },
    { // 3
      argomento: 'Piccarda Donati spiega che i beati sono felici dove Dio li vuole.',
      temi: ['volontà', 'pace', 'voto', 'monaca', 'violenza sulle donne', 'felicità'],
      voci: [
        { nome: 'Piccarda Donati', altri: ['Corso Donati'], chi: 'la sorella di Forese, rapita dal convento', da: 49, a: 57 },
        { nome: 'La sua volontà è nostra pace', altri: ['volontà di Dio'], chi: 'la risposta sulla felicità dei beati', da: 85, a: 87 },
        { nome: 'Costanza d’Altavilla', altri: ['madre di Federico II', 'gran Costanza'], chi: 'la madre di Federico II', da: 118, a: 120 },
      ],
    },
    { // 4
      argomento: 'Beatrice spiega dove stanno davvero i beati e distingue la volontà che cede da quella che resiste.',
      temi: ['volontà', 'violenza', 'dubbio', 'verità', 'Platone', 'linguaggio'],
      voci: [
        { nome: 'Platone', altri: ['Timeo'], chi: 'il ritorno delle anime alle stelle', da: 49, a: 66 },
        { nome: 'San Lorenzo e Muzio Scevola', altri: ['volontà'], chi: 'la volontà che non si piega', da: 82, a: 84 },
        { nome: 'Dubbio e verità', chi: 'il dubbio che spinge a cercare', da: 130, a: 132 },
      ],
    },
    { // 5
      argomento: 'Beatrice spiega il valore del voto. Nel cielo di Mercurio le anime si avvicinano come pesci.',
      temi: ['voto', 'promessa', 'libertà', 'volontà', 'Bibbia'],
      voci: [
        { nome: 'Libertà della volontà', chi: 'il dono più grande', da: 19, a: 24 },
        { nome: 'Iefte e Agamennone', altri: ['Ifigenia'], chi: 'promesse che era meglio non mantenere', da: 64, a: 72 },
      ],
    },
    { // 6
      argomento: 'Giustiniano racconta il volo dell’aquila, cioè la storia di Roma e dell’Impero.',
      temi: ['Impero', 'Roma', 'storia', 'leggi', 'politica', 'giustizia', 'guelfi', 'ghibellini'],
      voci: [
        { nome: 'Giustiniano', chi: 'l’imperatore delle leggi', da: 10, a: 24 },
        { nome: 'Aquila imperiale', altri: ['Giulio Cesare', 'Cleopatra', 'Augusto', 'Annibale', 'storia di Roma'], chi: 'le conquiste di Cesare', da: 55, a: 81 },
        { nome: 'Guelfi e ghibellini', chi: 'usano male il segno dell’aquila', da: 103, a: 111 },
        { nome: 'Romeo di Villanova', altri: ['Provenza'], chi: 'il ministro onesto, vicino all’esilio di Dante', da: 127, a: 142 },
      ],
    },
    { // 7
      argomento: 'Beatrice spiega perché Dio scelse di farsi uomo per salvare l’umanità.',
      temi: ['redenzione', 'incarnazione', 'peccato originale', 'Cristo', 'giustizia', 'misericordia', 'ebrei'],
      voci: [
        { nome: 'Peccato originale', altri: ['Adamo'], chi: 'l’uomo che non nacque è Adamo, non nominato', da: 25, a: 48 },
        { nome: 'Redenzione', altri: ['incarnazione', 'Gesù Cristo'], chi: 'perché serviva Dio stesso', da: 97, a: 120 },
      ],
    },
    { // 8
      argomento: 'Nel cielo di Venere Carlo Martello spiega perché i figli sono diversi dai padri.',
      temi: ['amore', 'natura', 'talento', 'educazione', 'eredità', 'società', 'politica'],
      voci: [
        { nome: 'Carlo Martello d’Angiò', chi: 'non dice il nome: è l’amico morto giovane', da: 55, a: 78 },
        { nome: 'Vespri siciliani', altri: ['Sicilia', 'Palermo'], chi: 'la rivolta contro gli Angiò', da: 73, a: 75 },
        { nome: 'Indole e destino', altri: ['talento', 'educazione'], chi: 'la natura va seguita, non forzata', da: 142, a: 148 },
      ],
    },
    { // 9
      argomento: 'Cunizza da Romano e Folchetto di Marsiglia parlano d’amore e denunciano l’avidità della Chiesa.',
      temi: ['amore', 'conversione', 'denaro', 'avidità', 'Chiesa', 'profezia', 'Veneto'],
      voci: [
        { nome: 'Cunizza da Romano', altri: ['Ezzelino'], chi: 'la sorella del tiranno Ezzelino', da: 31, a: 36 },
        { nome: 'Folchetto di Marsiglia', altri: ['Folco', 'trovatore'], chi: 'il poeta diventato vescovo', da: 94, a: 108 },
        { nome: 'Raab', chi: 'la prostituta che aiutò Giosuè', da: 115, a: 126 },
        { nome: 'Fiorino', altri: ['avarizia del clero'], chi: 'il fiore maledetto di Firenze', da: 130, a: 142 },
      ],
    },
    { // 10
      argomento: 'Nel cielo del Sole dodici sapienti formano una corona. Li presenta Tommaso d’Aquino.',
      temi: ['sapienza', 'teologia', 'filosofia', 'luce', 'armonia', 'studio'],
      voci: [
        { nome: 'San Tommaso d’Aquino', altri: ['Alberto Magno'], chi: 'il teologo domenicano', da: 94, a: 102 },
        { nome: 'Graziano, Pietro Lombardo e Dionigi', altri: ['Orosio', 'Paolo Orosio', 'Dionigi l’Areopagita'], chi: 'altri sapienti della corona', da: 103, a: 120 },
        { nome: 'Salomone', chi: 'non è nominato: la luce più bella', da: 109, a: 114 },
        { nome: 'Boezio', chi: 'non è nominato: l’anima che svelò il mondo ingannevole', da: 124, a: 129 },
        { nome: 'Isidoro, Beda e Riccardo di San Vittore', chi: 'tre dotti del Medioevo', da: 130, a: 132 },
        { nome: 'Sigieri di Brabante', chi: 'il maestro di Parigi dalle idee discusse', da: 136, a: 138 },
      ],
    },
    { // 11
      argomento: 'Il domenicano Tommaso racconta la vita di san Francesco, sposo della Povertà.',
      temi: ['povertà', 'santità', 'francescani', 'domenicani', 'Chiesa', 'ricchezza'],
      voci: [
        { nome: 'San Francesco d’Assisi', altri: ['Assisi', 'Povertà', 'frati francescani'], chi: 'dalla nascita alle stimmate', da: 43, a: 117 },
        { nome: 'Francesco e Povertà', chi: 'l’amore raccontato per immagini', da: 73, a: 81 },
        { nome: 'Stimmate', altri: ['Verna'], chi: 'l’ultimo sigillo', da: 106, a: 108 },
      ],
    },
    { // 12
      argomento: 'Il francescano Bonaventura racconta la vita di san Domenico.',
      temi: ['santità', 'eresia', 'domenicani', 'francescani', 'studio', 'Chiesa'],
      voci: [
        { nome: 'San Domenico di Guzmán', altri: ['Calaruega', 'frati domenicani'], chi: 'il campione della fede', da: 55, a: 105 },
        { nome: 'San Bonaventura da Bagnoregio', chi: 'il teologo francescano', da: 127, a: 132 },
        { nome: 'Gioacchino da Fiore', altri: ['Anselmo', 'Crisostomo', 'Rabano Mauro', 'Pietro Ispano'], chi: 'l’abate profeta e altri sapienti', da: 139, a: 141 },
      ],
    },
    { // 13
      argomento: 'Tommaso chiarisce in che cosa Salomone fu il più sapiente e invita a non giudicare in fretta.',
      temi: ['sapienza', 'prudenza', 'giudizio', 'creazione', 'governo', 're'],
      voci: [
        { nome: 'Sapienza di Salomone', altri: ['re'], chi: 'chiese la saggezza per governare', da: 94, a: 108 },
        { nome: 'Prudenza nel giudicare', chi: 'non giudicare in fretta', da: 130, a: 142 },
      ],
    },
    { // 14
      argomento: 'Salomone spiega la gloria dei corpi risorti. Nel cielo di Marte una croce di luce mostra Cristo.',
      temi: ['resurrezione', 'corpo', 'luce', 'croce', 'madri'],
      voci: [
        { nome: 'Resurrezione dei corpi', altri: ['resurrezione della carne'], chi: 'il corpo riunito all’anima', da: 43, a: 66 },
        { nome: 'Croce di Marte', altri: ['Gesù Cristo'], chi: 'la croce che lampeggia Cristo', da: 103, a: 108 },
      ],
    },
    { // 15
      argomento: 'Cacciaguida, trisavolo di Dante, ricorda la Firenze sobria dei suoi tempi.',
      temi: ['famiglia', 'antenati', 'Firenze', 'sobrietà', 'crociata', 'nostalgia', 'donne'],
      voci: [
        { nome: 'Cacciaguida', altri: ['trisavolo', 'antenato di Dante', 'Alighieri'], chi: 'si presenta al discendente', da: 88, a: 96 },
        { nome: 'Firenze antica', chi: 'la città sobria e pacifica', da: 97, a: 132 },
        { nome: 'Crociata', altri: ['Corrado III', 'imperatore'], chi: 'la morte in Terra santa', da: 139, a: 148 },
      ],
    },
    { // 16
      argomento: 'Cacciaguida elenca le grandi famiglie fiorentine e la loro rovina.',
      temi: ['nobiltà', 'Firenze', 'famiglia', 'decadenza', 'immigrazione', 'politica'],
      voci: [
        { nome: 'Nobiltà di sangue', chi: 'il vanto della nobiltà', da: 1, a: 9 },
        { nome: 'Famiglie fiorentine', altri: ['Ughi', 'Donati', 'Uberti', 'Amidei'], chi: 'le casate antiche', da: 88, a: 96 },
        { nome: 'Buondelmonte dei Buondelmonti', altri: ['Amidei', 'guelfi e ghibellini'], chi: 'le nozze mancate che divisero la città', da: 139, a: 144 },
      ],
    },
    { // 17
      argomento: 'Cacciaguida predice a Dante l’esilio e gli affida il compito di dire tutta la verità.',
      temi: ['esilio', 'profezia', 'verità', 'missione', 'poesia', 'coraggio', 'povertà'],
      voci: [
        { nome: 'Esilio di Dante', altri: ['profezia dell’esilio', 'pane altrui'], chi: 'quanto sa di sale il pane degli altri', da: 55, a: 69 },
        { nome: 'Bartolomeo della Scala', altri: ['Verona', 'Scaligeri'], chi: 'non è nominato: il «gran Lombardo» che lo accoglierà', da: 70, a: 78 },
        { nome: 'Cangrande della Scala', altri: ['Verona', 'Scaligeri'], chi: 'non è nominato: è ancora un ragazzo', da: 76, a: 93 },
        { nome: 'Missione del poeta', altri: ['verità'], chi: 'scrivere tutto ciò che ha visto', da: 127, a: 142 },
      ],
    },
    { // 18
      argomento: 'Passano gli eroi della fede. Nel cielo di Giove le anime scrivono parole e formano un’aquila.',
      temi: ['giustizia', 'guerra', 'fede', 'scrittura', 'simonia'],
      voci: [
        { nome: 'Carlo Magno, Orlando e Goffredo di Buglione', altri: ['Giosuè', 'Giuda Maccabeo', 'Roberto Guiscardo', 'crociate'], chi: 'gli eroi della croce', da: 37, a: 48 },
        { nome: 'Amate la giustizia', altri: ['aquila', 'Diligite iustitiam'], chi: 'la frase scritta in cielo', da: 91, a: 93 },
        { nome: 'San Paolo e san Pietro', altri: ['San Paolo', 'Paulo', 'papa', 'Giovanni XXII'], chi: 'l’accusa a un papa, non nominato, che dimentica Pietro e Paolo', da: 130, a: 136 },
      ],
    },
    { // 19
      argomento: 'L’aquila risponde a un dubbio antico: perché è condannato chi non ha mai sentito parlare di Cristo?',
      temi: ['giustizia divina', 'fede', 'battesimo', 'non credenti', 'pagani', 'India', 're'],
      voci: [
        { nome: 'Uomo nato sull’Indo', altri: ['non battezzati', 'India'], chi: 'la domanda sulla giustizia di Dio', da: 70, a: 90 },
        { nome: 'Cattivi re cristiani', altri: ['re', 'Alberto d’Asburgo', 'Filippo il Bello'], chi: 'l’accusa ai re del tempo', da: 115, a: 141 },
      ],
    },
    { // 20
      argomento: 'Nell’occhio dell’aquila brillano sei spiriti giusti; due di loro erano pagani.',
      temi: ['giustizia', 'salvezza', 'pagani', 'predestinazione', 'speranza', 're'],
      voci: [
        { nome: 'Re Davide', chi: 'non è nominato: è la pupilla dell’aquila', da: 37, a: 42 },
        { nome: 'Traiano', altri: ['imperatore'], chi: 'non è nominato: tornò in vita per le preghiere di Gregorio Magno', da: 43, a: 48 },
        { nome: 'Costantino', altri: ['imperatore', 'Ezechia', 'Guglielmo II d’Altavilla'], chi: 'il dono fatto con buona intenzione', da: 55, a: 60 },
        { nome: 'Rifeo troiano', chi: 'il pagano salvato', da: 67, a: 72 },
      ],
    },
    { // 21
      argomento: 'Nel cielo di Saturno, in silenzio, Pier Damiani critica il lusso dei prelati.',
      temi: ['contemplazione', 'silenzio', 'monaci', 'lusso', 'Chiesa', 'predestinazione'],
      voci: [
        { nome: 'Scala d’oro', altri: ['scala di Giacobbe'], chi: 'la scala dei contemplativi', da: 28, a: 33 },
        { nome: 'Pier Damiani', altri: ['Pietro Damiano', 'Fonte Avellana'], chi: 'il monaco diventato cardinale', da: 106, a: 126 },
        { nome: 'Lusso dei prelati', chi: 'cavalli e mantelli dei cardinali', da: 133, a: 135 },
      ],
    },
    { // 22
      argomento: 'San Benedetto lamenta la decadenza dei monasteri. Dante guarda la Terra dall’alto e ne vede la piccolezza.',
      temi: ['monaci', 'decadenza', 'Terra', 'distacco', 'costellazioni', 'preghiera'],
      voci: [
        { nome: 'San Benedetto da Norcia', altri: ['Montecassino', 'Cassino'], chi: 'non dice il nome: portò la fede sul monte di Cassino', da: 37, a: 51 },
        { nome: 'Costellazione dei Gemelli', altri: ['segno zodiacale di Dante'], chi: 'il segno sotto cui nacque Dante', da: 112, a: 123 },
        { nome: 'Terra vista dal cielo', altri: ['aiuola', 'globo'], chi: 'il sorriso davanti alla Terra piccola', da: 133, a: 138 },
      ],
    },
    { // 23
      argomento: 'Dante assiste al trionfo di Cristo e all’incoronazione di Maria.',
      temi: ['luce', 'Cristo', 'Maria', 'sorriso', 'maternità', 'indicibile'],
      voci: [
        { nome: 'Trionfo di Cristo', altri: ['Gesù'], chi: 'le schiere dei salvati', da: 19, a: 24 },
        { nome: 'Maria', altri: ['Vergine', 'Madonna', 'rosa'], chi: 'la rosa in cui Dio si fece uomo', da: 73, a: 75 },
        { nome: 'Arcangelo Gabriele', chi: 'non è nominato: la fiamma che gira intorno a Maria', da: 103, a: 111 },
      ],
    },
    { // 24
      argomento: 'San Pietro interroga Dante sulla fede.',
      temi: ['fede', 'esame', 'ragione', 'miracoli', 'credo'],
      voci: [
        { nome: 'San Pietro', altri: ['fede'], chi: 'l’esaminatore della fede', da: 34, a: 39 },
        { nome: 'San Paolo', altri: ['fede'], chi: 'non è nominato: è il «caro frate» di Pietro, di cui Dante cita la definizione', da: 61, a: 66 },
        { nome: 'Credo di Dante', chi: 'la professione di fede', da: 130, a: 147 },
      ],
    },
    { // 25
      argomento: 'San Giacomo interroga Dante sulla speranza. Dante spera di tornare a Firenze come poeta.',
      temi: ['speranza', 'esilio', 'ritorno', 'poesia', 'Firenze'],
      voci: [
        { nome: 'Speranza del ritorno', altri: ['poema sacro', 'Firenze'], chi: 'il desiderio di tornare da poeta', da: 1, a: 12 },
        { nome: 'San Giacomo', altri: ['Santiago', 'Galizia'], chi: 'non è nominato: l’apostolo venerato in Galizia', da: 16, a: 18 },
        { nome: 'San Giovanni', altri: ['apostolo Giovanni'], chi: 'non è nominato: colui che si chinò sul petto di Cristo', da: 112, a: 114 },
      ],
    },
    { // 26
      argomento: 'San Giovanni interroga Dante sulla carità. Adamo racconta la sua storia e parla delle lingue.',
      temi: ['carità', 'amore', 'Adamo', 'lingua', 'peccato originale', 'tempo'],
      voci: [
        { nome: 'Carità', altri: ['amore di Dio', 'San Giovanni'], chi: 'le ragioni dell’amore', da: 16, a: 18 },
        { nome: 'Adamo', chi: 'il primo uomo', da: 82, a: 117 },
        { nome: 'Origine delle lingue', altri: ['lingua di Adamo', 'Babele'], chi: 'la lingua cambia con gli uomini', da: 124, a: 138 },
      ],
    },
    { // 27
      argomento: 'San Pietro, rosso di sdegno, accusa i suoi successori. Dante sale al Primo Mobile.',
      temi: ['Chiesa', 'corruzione', 'papato', 'sdegno', 'tempo', 'avidità'],
      voci: [
        { nome: 'Invettiva di san Pietro', altri: ['Bonifacio VIII', 'papa'], chi: 'l’accusa a chi usurpa il suo posto', da: 22, a: 66 },
        { nome: 'Primo Mobile', altri: ['tempo'], chi: 'dove nasce il movimento', da: 106, a: 120 },
      ],
    },
    { // 28
      argomento: 'Dio appare come un punto di luce, circondato dai nove cori degli angeli.',
      temi: ['angeli', 'Dio', 'luce', 'ordine', 'universo', 'infinito'],
      voci: [
        { nome: 'Punto di luce', altri: ['Dio'], chi: 'un punto piccolissimo e acutissimo', da: 16, a: 27 },
        { nome: 'Cori angelici', altri: ['gerarchie angeliche', 'Serafini', 'Cherubini', 'Troni', 'angeli'], chi: 'i nove cori', da: 97, a: 126 },
        { nome: 'Dionigi l’Areopagita e Gregorio Magno', altri: ['San Paolo'], chi: 'chi descrisse i cori, istruito da Paolo, non nominato', da: 130, a: 139 },
      ],
    },
    { // 29
      argomento: 'Beatrice spiega la creazione degli angeli e critica i predicatori che raccontano favole.',
      temi: ['creazione', 'angeli', 'predicazione', 'Vangelo', 'menzogna', 'tempo'],
      voci: [
        { nome: 'Creazione degli angeli', altri: ['creazione'], chi: 'perché Dio creò', da: 13, a: 24 },
        { nome: 'Caduta di Lucifero', altri: ['Satana', 'angeli ribelli'], chi: 'la superbia dell’angelo', da: 55, a: 57 },
        { nome: 'Cattivi predicatori', altri: ['sant’Antonio', 'indulgenze'], chi: 'prediche piene di battute', da: 109, a: 126 },
      ],
    },
    { // 30
      argomento: 'Nell’Empireo un fiume di luce diventa una rosa. Un seggio attende l’imperatore Arrigo VII.',
      temi: ['luce', 'Empireo', 'bellezza', 'visione', 'Impero', 'politica'],
      voci: [
        { nome: 'Empireo', altri: ['cielo di luce'], chi: 'luce, amore e gioia', da: 40, a: 42 },
        { nome: 'Fiume di luce', chi: 'il fiume tra due rive fiorite', da: 61, a: 69 },
        { nome: 'Arrigo VII', altri: ['Enrico VII di Lussemburgo', 'imperatore'], chi: 'il seggio vuoto con la corona', da: 136, a: 138 },
      ],
    },
    { // 31
      argomento: 'I beati formano una candida rosa. Beatrice torna al suo posto e san Bernardo prende il suo.',
      temi: ['rosa', 'addio', 'gratitudine', 'contemplazione', 'pace'],
      voci: [
        { nome: 'Candida rosa', altri: ['angeli', 'api'], chi: 'gli angeli come api', da: 1, a: 12 },
        { nome: 'San Bernardo di Chiaravalle', chi: 'l’ultima guida', da: 58, a: 63 },
        { nome: 'Addio a Beatrice', altri: ['ringraziamento a Beatrice'], chi: 'l’ultima preghiera e l’ultimo sorriso', da: 79, a: 93 },
      ],
    },
    { // 32
      argomento: 'San Bernardo mostra i posti dei beati nella rosa.',
      temi: ['ordine', 'bambini', 'grazia', 'donne della Bibbia', 'Maria'],
      voci: [
        { nome: 'Eva, Rachele, Sara, Rebecca, Giuditta e Rut', altri: ['donne della Bibbia'], chi: 'le donne sotto Maria', da: 4, a: 15 },
        { nome: 'Bambini in paradiso', altri: ['infanti', 'neonati'], chi: 'salvi senza meriti propri', da: 40, a: 45 },
        { nome: 'Santa Lucia', altri: ['sant’Anna', 'Adamo', 'Mosè'], chi: 'i vicini di Adamo e di Pietro', da: 133, a: 138 },
      ],
    },
    { // 33
      argomento: 'San Bernardo prega Maria. Dante vede Dio e il poema finisce sulla parola stelle.',
      temi: ['Dio', 'visione', 'preghiera', 'Trinità', 'amore', 'indicibile', 'memoria'],
      voci: [
        { nome: 'Preghiera alla Vergine', altri: ['Maria', 'Madonna', 'San Bernardo'], chi: 'la preghiera di san Bernardo', da: 1, a: 39 },
        { nome: 'Unità dell’universo', altri: ['volume'], chi: 'tutto legato in un solo volume', da: 85, a: 90 },
        { nome: 'Trinità', altri: ['tre cerchi', 'tre giri'], chi: 'i tre cerchi di tre colori', da: 115, a: 120 },
        { nome: 'Quadratura del cerchio', altri: ['geometra', 'incarnazione'], chi: 'il volto umano nel cerchio', da: 133, a: 141 },
        { nome: 'Amore che muove il sole', altri: ['finale'], chi: 'l’ultimo verso del poema', da: 145, a: 145 },
      ],
    },
  ],
}
