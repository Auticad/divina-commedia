/** Memoria del browser per piccole comodità. Se non è disponibile l'app funziona lo stesso. */
export function ricorda(chiave: string, valore: string) {
  try { localStorage.setItem(`commedia-${chiave}`, valore) } catch { /* memoria non disponibile */ }
}
export function rileggi(chiave: string): string | null {
  try { return localStorage.getItem(`commedia-${chiave}`) } catch { return null }
}
