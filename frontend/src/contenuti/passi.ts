import type { Passo } from './tipi'

/** I versi che sostengono ciò che la tappa racconta, oltre al brano. */
export const PASSI: Record<string, Passo[]> = {
  selva: [
    { cantica: 'inferno', canto: 1, da: 64, a: 69, che: 'l’incontro con Virgilio' },
    { cantica: 'inferno', canto: 1, da: 91, a: 102, che: 'la strada attraverso l’aldilà' },
    { cantica: 'inferno', canto: 2, da: 31, a: 33, che: 'il dubbio di Dante' },
    { cantica: 'inferno', canto: 2, da: 94, a: 105, che: 'Maria, Lucia e Beatrice' },
  ],
  porta: [
    { cantica: 'inferno', canto: 3, da: 34, a: 42, che: 'chi non scelse, e gli angeli neutrali' },
    { cantica: 'inferno', canto: 3, da: 58, a: 60, che: 'il gran rifiuto' },
    { cantica: 'inferno', canto: 3, da: 64, a: 69, che: 'la pena' },
  ],
  acheronte: [
    { cantica: 'inferno', canto: 3, da: 109, a: 111, che: 'il remo di Caronte' },
    { cantica: 'inferno', canto: 3, da: 124, a: 126, che: 'la paura che diventa desiderio' },
    { cantica: 'inferno', canto: 3, da: 133, a: 136, che: 'il terremoto e il sonno' },
  ],
  limbo: [
    { cantica: 'inferno', canto: 4, da: 106, a: 108, che: 'il castello' },
    { cantica: 'inferno', canto: 4, da: 100, a: 102, che: 'Dante tra i poeti' },
    { cantica: 'inferno', canto: 4, da: 130, a: 132, che: 'Aristotele' },
    { cantica: 'inferno', canto: 4, da: 127, a: 129, che: 'il Saladino' },
  ],
  lussuriosi: [
    { cantica: 'inferno', canto: 5, da: 4, a: 12, che: 'Minosse e la coda' },
    { cantica: 'inferno', canto: 5, da: 37, a: 39, che: 'la colpa' },
    { cantica: 'inferno', canto: 5, da: 127, a: 138, che: 'il libro e il bacio' },
    { cantica: 'inferno', canto: 5, da: 142, a: 142, che: 'lo svenimento' },
  ],
  golosi: [
    { cantica: 'inferno', canto: 6, da: 13, a: 21, che: 'Cerbero' },
    { cantica: 'inferno', canto: 6, da: 64, a: 75, che: 'la profezia su Firenze' },
    { cantica: 'inferno', canto: 6, da: 73, a: 75, che: 'le cause delle discordie' },
  ],
  avari: [
    { cantica: 'inferno', canto: 7, da: 46, a: 48, che: 'i chierici' },
    { cantica: 'inferno', canto: 7, da: 76, a: 87, che: 'la Fortuna' },
    { cantica: 'inferno', canto: 7, da: 52, a: 54, che: 'perché sono irriconoscibili' },
  ],
  stige: [
    { cantica: 'inferno', canto: 7, da: 121, a: 126, che: 'chi sta sotto il fango' },
    { cantica: 'inferno', canto: 8, da: 43, a: 45, che: 'l’abbraccio di Virgilio' },
    { cantica: 'inferno', canto: 8, da: 61, a: 63, che: 'il nome' },
  ],
  dite: [
    { cantica: 'inferno', canto: 8, da: 115, a: 117, che: 'la porta chiusa' },
    { cantica: 'inferno', canto: 9, da: 52, a: 57, che: 'le Furie e Medusa' },
    { cantica: 'inferno', canto: 9, da: 61, a: 63, che: 'l’invito a chi legge' },
    { cantica: 'inferno', canto: 8, da: 124, a: 126, che: 'la porta dell’inferno, senza serratura' },
  ],
  eretici: [
    { cantica: 'inferno', canto: 10, da: 91, a: 93, che: 'Farinata difende Firenze' },
    { cantica: 'inferno', canto: 10, da: 67, a: 72, che: 'Cavalcante e il figlio' },
    { cantica: 'inferno', canto: 10, da: 100, a: 108, che: 'che cosa vedono i dannati' },
    { cantica: 'inferno', canto: 10, da: 13, a: 15, che: 'gli epicurei' },
  ],
  flegetonte: [
    { cantica: 'inferno', canto: 11, da: 25, a: 27, che: 'la frode' },
    { cantica: 'inferno', canto: 11, da: 79, a: 84, che: 'il richiamo all’Etica' },
    { cantica: 'inferno', canto: 12, da: 94, a: 96, che: 'la richiesta al centauro' },
  ],
  suicidi: [
    { cantica: 'inferno', canto: 13, da: 73, a: 75, che: 'l’innocenza di Pier' },
    { cantica: 'inferno', canto: 13, da: 103, a: 108, che: 'i corpi appesi ai rami' },
    { cantica: 'inferno', canto: 13, da: 124, a: 129, che: 'gli scialacquatori' },
  ],
  sabbione: [
    { cantica: 'inferno', canto: 15, da: 25, a: 30, che: 'Dante lo riconosce dal volto' },
    { cantica: 'inferno', canto: 14, da: 28, a: 30, che: 'la pioggia di fuoco' },
    { cantica: 'inferno', canto: 14, da: 124, a: 126, che: 'sempre a sinistra' },
    { cantica: 'inferno', canto: 15, da: 118, a: 123, che: 'l’addio di Brunetto' },
  ],
  gerione: [
    { cantica: 'inferno', canto: 16, da: 127, a: 132, che: 'il giuramento sul poema' },
    { cantica: 'inferno', canto: 17, da: 115, a: 117, che: 'il vento sul viso' },
    { cantica: 'inferno', canto: 17, da: 25, a: 27, che: 'la coda velenosa' },
  ],
  'bolgia-1': [
    { cantica: 'inferno', canto: 18, da: 28, a: 33, che: 'i pellegrini del giubileo' },
    { cantica: 'inferno', canto: 18, da: 55, a: 57, che: 'Venedico' },
    { cantica: 'inferno', canto: 18, da: 91, a: 96, che: 'Isifile ingannata' },
  ],
  'bolgia-2': [
    { cantica: 'inferno', canto: 18, da: 124, a: 126, che: 'la confessione di Alessio' },
    { cantica: 'inferno', canto: 18, da: 133, a: 135, che: 'Taide' },
  ],
  'bolgia-3': [
    { cantica: 'inferno', canto: 19, da: 52, a: 57, che: 'l’equivoco' },
    { cantica: 'inferno', canto: 19, da: 118, a: 120, che: 'la rabbia di Niccolò' },
  ],
  'bolgia-4': [
    { cantica: 'inferno', canto: 20, da: 28, a: 30, che: 'il rimprovero di Virgilio' },
    { cantica: 'inferno', canto: 20, da: 91, a: 93, che: 'il nome di Mantova' },
    { cantica: 'inferno', canto: 20, da: 97, a: 99, che: 'la correzione di Virgilio' },
  ],
  'bolgia-5': [
    { cantica: 'inferno', canto: 21, da: 40, a: 42, che: 'la corruzione' },
    { cantica: 'inferno', canto: 21, da: 52, a: 54, che: 'gli uncini' },
    { cantica: 'inferno', canto: 22, da: 31, a: 36, che: 'i diavoli pescano un dannato' },
  ],
  'bolgia-6': [
    { cantica: 'inferno', canto: 23, da: 115, a: 117, che: 'Caifa' },
    { cantica: 'inferno', canto: 23, da: 142, a: 144, che: 'la battuta sul diavolo' },
    { cantica: 'inferno', canto: 23, da: 103, a: 108, che: 'Catalano e Loderingo' },
  ],
  'bolgia-7': [
    { cantica: 'inferno', canto: 24, da: 124, a: 126, che: 'Vanni Fucci' },
    { cantica: 'inferno', canto: 24, da: 142, a: 151, che: 'la profezia' },
    { cantica: 'inferno', canto: 25, da: 94, a: 102, che: 'la sfida ai poeti antichi' },
  ],
  'bolgia-8': [
    { cantica: 'inferno', canto: 26, da: 133, a: 135, che: 'la montagna' },
    { cantica: 'inferno', canto: 26, da: 142, a: 142, che: 'il naufragio' },
    { cantica: 'inferno', canto: 26, da: 58, a: 63, che: 'le colpe di Ulisse' },
    { cantica: 'inferno', canto: 27, da: 118, a: 120, che: 'Guido e la falsa assoluzione' },
  ],
  'bolgia-9': [
    { cantica: 'inferno', canto: 28, da: 142, a: 142, che: 'la parola contrapasso' },
    { cantica: 'inferno', canto: 28, da: 40, a: 42, che: 'le ferite che si riaprono' },
    { cantica: 'inferno', canto: 28, da: 106, a: 108, che: 'Mosca dei Lamberti' },
  ],
  'bolgia-10': [
    { cantica: 'inferno', canto: 30, da: 100, a: 102, che: 'la lite' },
    { cantica: 'inferno', canto: 30, da: 130, a: 132, che: 'il rimprovero di Virgilio' },
    { cantica: 'inferno', canto: 30, da: 88, a: 90, che: 'il fiorino falso' },
  ],
  giganti: [
    { cantica: 'inferno', canto: 31, da: 67, a: 69, che: 'le parole di Nembrot' },
    { cantica: 'inferno', canto: 31, da: 94, a: 96, che: 'la colpa di Fialte' },
    { cantica: 'inferno', canto: 31, da: 100, a: 102, che: 'Anteo sciolto' },
  ],
  caina: [
    { cantica: 'inferno', canto: 32, da: 1, a: 3, che: 'la lingua dura' },
    { cantica: 'inferno', canto: 32, da: 34, a: 39, che: 'le ombre nel ghiaccio' },
    { cantica: 'inferno', canto: 32, da: 40, a: 42, che: 'i due fratelli' },
    { cantica: 'inferno', canto: 5, da: 106, a: 108, che: 'l’annuncio di Francesca' },
  ],
  antenora: [
    { cantica: 'inferno', canto: 33, da: 1, a: 3, che: 'l’inizio del racconto' },
    { cantica: 'inferno', canto: 33, da: 73, a: 75, che: 'il verso ambiguo' },
    { cantica: 'inferno', canto: 33, da: 79, a: 90, che: 'la maledizione di Pisa' },
  ],
  tolomea: [
    { cantica: 'inferno', canto: 33, da: 127, a: 132, che: 'l’anima che cade prima della morte' },
    { cantica: 'inferno', canto: 33, da: 139, a: 141, che: 'Branca Doria' },
    { cantica: 'inferno', canto: 33, da: 148, a: 150, che: 'la promessa non mantenuta' },
  ],
  giudecca: [
    { cantica: 'inferno', canto: 34, da: 49, a: 54, che: 'il vento delle ali' },
    { cantica: 'inferno', canto: 34, da: 55, a: 57, che: 'le tre bocche' },
    { cantica: 'inferno', canto: 34, da: 25, a: 27, che: 'lo sgomento di Dante' },
  ],
  burella: [
    { cantica: 'inferno', canto: 34, da: 109, a: 111, che: 'il centro della Terra' },
    { cantica: 'inferno', canto: 34, da: 79, a: 81, che: 'il capovolgimento' },
    { cantica: 'inferno', canto: 34, da: 121, a: 126, che: 'la caduta e la montagna' },
  ],
  spiaggia: [
    { cantica: 'purgatorio', canto: 1, da: 70, a: 75, che: 'Catone e la libertà' },
    { cantica: 'purgatorio', canto: 1, da: 133, a: 135, che: 'il giunco che rinasce' },
    { cantica: 'purgatorio', canto: 2, da: 112, a: 114, che: 'il canto di Casella' },
    { cantica: 'purgatorio', canto: 2, da: 121, a: 123, che: 'il rimprovero' },
  ],
  manfredi: [
    { cantica: 'purgatorio', canto: 3, da: 133, a: 138, che: 'la scomunica non decide' },
    { cantica: 'purgatorio', canto: 3, da: 139, a: 144, che: 'l’attesa' },
    { cantica: 'purgatorio', canto: 3, da: 124, a: 132, che: 'il corpo disseppellito' },
  ],
  belacqua: [
    { cantica: 'purgatorio', canto: 4, da: 88, a: 90, che: 'la legge della montagna' },
    { cantica: 'purgatorio', canto: 4, da: 127, a: 135, che: 'la risposta di Belacqua' },
  ],
  pia: [
    { cantica: 'purgatorio', canto: 5, da: 106, a: 108, che: 'la salvezza di Buonconte' },
    { cantica: 'purgatorio', canto: 5, da: 100, a: 102, che: 'la morte di Buonconte' },
  ],
  sordello: [
    { cantica: 'purgatorio', canto: 6, da: 64, a: 66, che: 'Sordello solo' },
    { cantica: 'purgatorio', canto: 6, da: 97, a: 99, che: 'l’accusa all’imperatore' },
    { cantica: 'purgatorio', canto: 7, da: 52, a: 54, che: 'la regola della notte' },
  ],
  valletta: [
    { cantica: 'purgatorio', canto: 8, da: 25, a: 27, che: 'le spade' },
    { cantica: 'purgatorio', canto: 8, da: 133, a: 138, che: 'l’esilio e i Malaspina' },
    { cantica: 'purgatorio', canto: 8, da: 97, a: 99, che: 'il serpente' },
  ],
  'porta-purgatorio': [
    { cantica: 'purgatorio', canto: 9, da: 112, a: 114, che: 'le sette P' },
    { cantica: 'purgatorio', canto: 9, da: 130, a: 132, che: 'non voltarsi' },
    { cantica: 'purgatorio', canto: 9, da: 55, a: 57, che: 'santa Lucia' },
  ],
  superbi: [
    { cantica: 'purgatorio', canto: 11, da: 1, a: 3, che: 'la preghiera' },
    { cantica: 'purgatorio', canto: 12, da: 1, a: 3, che: 'Dante cammina curvo' },
    { cantica: 'purgatorio', canto: 13, da: 136, a: 138, che: 'il peccato che Dante teme' },
    { cantica: 'purgatorio', canto: 11, da: 139, a: 141, che: 'l’annuncio dell’esilio' },
  ],
  invidiosi: [
    { cantica: 'purgatorio', canto: 13, da: 109, a: 111, che: 'Sapia' },
    { cantica: 'purgatorio', canto: 13, da: 73, a: 75, che: 'lo scrupolo di Dante' },
  ],
  iracondi: [
    { cantica: 'purgatorio', canto: 16, da: 106, a: 114, che: 'i due soli' },
    { cantica: 'purgatorio', canto: 16, da: 103, a: 105, che: 'la causa del male' },
    { cantica: 'purgatorio', canto: 17, da: 103, a: 105, che: 'l’amore, seme di tutto' },
  ],
  accidiosi: [
    { cantica: 'purgatorio', canto: 18, da: 61, a: 63, che: 'la libertà di scegliere' },
    { cantica: 'purgatorio', canto: 18, da: 46, a: 48, che: 'fin dove arriva la ragione' },
    { cantica: 'purgatorio', canto: 18, da: 118, a: 120, che: 'l’abate' },
  ],
  'avari-purgatorio': [
    { cantica: 'purgatorio', canto: 21, da: 94, a: 99, che: 'l’Eneide, madre e nutrice' },
    { cantica: 'purgatorio', canto: 21, da: 130, a: 132, che: 'l’abbraccio impossibile' },
    { cantica: 'purgatorio', canto: 22, da: 67, a: 75, che: 'il lume dietro le spalle' },
    { cantica: 'purgatorio', canto: 20, da: 43, a: 45, che: 'Ugo Capeto' },
  ],
  'golosi-purgatorio': [
    { cantica: 'purgatorio', canto: 23, da: 43, a: 48, che: 'Forese riconosciuto dalla voce' },
    { cantica: 'purgatorio', canto: 23, da: 85, a: 87, che: 'le preghiere di Nella' },
    { cantica: 'purgatorio', canto: 23, da: 31, a: 33, che: 'il volto scavato' },
  ],
  'lussuriosi-purgatorio': [
    { cantica: 'purgatorio', canto: 26, da: 97, a: 99, che: 'Guinizzelli, padre' },
    { cantica: 'purgatorio', canto: 26, da: 115, a: 117, che: 'il miglior fabbro' },
    { cantica: 'purgatorio', canto: 26, da: 31, a: 33, che: 'il bacio rapido' },
  ],
  congedo: [
    { cantica: 'purgatorio', canto: 27, da: 34, a: 36, che: 'il nome di Beatrice' },
    { cantica: 'purgatorio', canto: 27, da: 43, a: 45, che: 'il sorriso di Virgilio' },
    { cantica: 'purgatorio', canto: 29, da: 55, a: 57, che: 'Virgilio risponde solo con lo sguardo' },
  ],
  eden: [
    { cantica: 'purgatorio', canto: 28, da: 130, a: 135, che: 'i due fiumi' },
    { cantica: 'purgatorio', canto: 28, da: 145, a: 147, che: 'il sorriso dei poeti' },
    { cantica: 'inferno', canto: 1, da: 4, a: 6, che: 'la selva dell’inizio' },
  ],
  beatrice: [
    { cantica: 'purgatorio', canto: 30, da: 55, a: 57, che: 'il nome di Dante' },
    { cantica: 'purgatorio', canto: 31, da: 49, a: 54, che: 'il rimprovero' },
    { cantica: 'purgatorio', canto: 33, da: 145, a: 145, che: 'l’ultimo verso' },
  ],
  ascesa: [
    { cantica: 'paradiso', canto: 1, da: 79, a: 81, che: 'la sfera del fuoco' },
    { cantica: 'paradiso', canto: 1, da: 103, a: 108, che: 'l’ordine dell’universo' },
    { cantica: 'paradiso', canto: 1, da: 136, a: 141, che: 'salire è naturale' },
  ],
  luna: [
    { cantica: 'paradiso', canto: 3, da: 85, a: 87, che: 'la risposta di Piccarda' },
    { cantica: 'paradiso', canto: 3, da: 106, a: 108, che: 'il rapimento' },
    { cantica: 'paradiso', canto: 4, da: 40, a: 42, che: 'perché i beati si mostrano nei cieli' },
    { cantica: 'paradiso', canto: 3, da: 118, a: 120, che: 'Costanza' },
  ],
  mercurio: [
    { cantica: 'paradiso', canto: 6, da: 100, a: 105, che: 'guelfi e ghibellini' },
    { cantica: 'paradiso', canto: 6, da: 139, a: 142, che: 'Romeo' },
    { cantica: 'paradiso', canto: 6, da: 112, a: 114, che: 'chi sta in questo cielo' },
  ],
  venere: [
    { cantica: 'paradiso', canto: 8, da: 91, a: 93, che: 'la domanda di Dante' },
    { cantica: 'paradiso', canto: 8, da: 145, a: 148, che: 'la natura forzata' },
    { cantica: 'paradiso', canto: 9, da: 31, a: 33, che: 'Cunizza' },
  ],
  sole: [
    { cantica: 'paradiso', canto: 10, da: 109, a: 114, che: 'Salomone' },
    { cantica: 'paradiso', canto: 10, da: 136, a: 138, che: 'Sigieri' },
    { cantica: 'paradiso', canto: 12, da: 127, a: 129, che: 'Bonaventura' },
  ],
  marte: [
    { cantica: 'paradiso', canto: 17, da: 127, a: 132, che: 'l’invito a dire la verità' },
    { cantica: 'paradiso', canto: 15, da: 148, a: 148, che: 'la morte in crociata' },
    { cantica: 'paradiso', canto: 17, da: 106, a: 111, che: 'la paura di Dante' },
  ],
  giove: [
    { cantica: 'paradiso', canto: 19, da: 79, a: 81, che: 'la vista corta' },
    { cantica: 'paradiso', canto: 20, da: 67, a: 69, che: 'Rifeo' },
    { cantica: 'paradiso', canto: 18, da: 91, a: 93, che: 'la frase latina' },
    { cantica: 'paradiso', canto: 20, da: 94, a: 99, che: 'la porta aperta all’amore' },
  ],
  saturno: [
    { cantica: 'paradiso', canto: 21, da: 4, a: 9, che: 'perché Beatrice non sorride' },
    { cantica: 'paradiso', canto: 22, da: 73, a: 75, che: 'la regola dimenticata' },
    { cantica: 'paradiso', canto: 22, da: 70, a: 72, che: 'la scala di Giacobbe' },
  ],
  'stelle-fisse': [
    { cantica: 'paradiso', canto: 24, da: 46, a: 51, che: 'l’esame' },
    { cantica: 'paradiso', canto: 26, da: 139, a: 142, che: 'le ore di Adamo' },
    { cantica: 'paradiso', canto: 22, da: 133, a: 135, che: 'la Terra piccola' },
  ],
  'primo-mobile': [
    { cantica: 'paradiso', canto: 28, da: 40, a: 42, che: 'tutto dipende dal punto' },
    { cantica: 'paradiso', canto: 28, da: 64, a: 69, che: 'il cosmo rovesciato' },
  ],
  rosa: [
    { cantica: 'paradiso', canto: 30, da: 40, a: 42, che: 'la luce dell’Empireo' },
    { cantica: 'paradiso', canto: 31, da: 58, a: 60, che: 'il vecchio al posto di Beatrice' },
    { cantica: 'paradiso', canto: 31, da: 85, a: 87, che: 'il ringraziamento' },
  ],
  preghiera: [
    { cantica: 'paradiso', canto: 33, da: 22, a: 27, che: 'il viaggio in una terzina' },
    { cantica: 'paradiso', canto: 33, da: 37, a: 39, che: 'i beati pregano con lui' },
  ],
  visione: [
    { cantica: 'paradiso', canto: 33, da: 85, a: 87, che: 'il volume dell’universo' },
    { cantica: 'paradiso', canto: 33, da: 115, a: 117, che: 'i tre cerchi' },
    { cantica: 'paradiso', canto: 33, da: 58, a: 63, che: 'il ricordo che svanisce' },
  ],
}
