export type Cantica = 'inferno' | 'purgatorio' | 'paradiso'
export type Voce = 'Dante' | 'Virgilio' | 'Beatrice' | 'Bernardo'

export interface Brano { canto: number; da: number; a: number }
export interface Personaggio { nome: string; chi: string }
/** Una riga di dialogo, scritta per l'app: non sono parole di Dante. */
export interface Battuta { voce: Voce; testo: string }

/**
 * Una tappa del viaggio. Nei testi in prosa ciò che sta tra «virgolette basse» è citazione letterale del poema:
 * un test controlla che esista davvero.
 */
export interface Tappa {
  id: string
  cantica: Cantica
  /** Nome breve, usato anche sulla mappa. */
  luogo: string
  titolo: string
  canti: number[]
  guida: Exclude<Voce, 'Dante'> | null
  brano: Brano
  parafrasi: string
  essenziale: string
  approfondimento: string
  pena?: string
  contrappasso?: string
  personaggi: Personaggio[]
}

/** Un passo del poema che sostiene ciò che la tappa racconta. */
export interface Passo { cantica: Cantica; canto: number; da: number; a: number; che: string }
/** Uno studio o una voce di enciclopedia consultata per la revisione. */
export interface Fonte { titolo: string; opera: string; url: string }
