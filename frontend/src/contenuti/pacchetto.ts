import { DIALOGHI } from './dialoghi'
import { TAPPE } from './indice'

/** Le tappe con le loro scene, nella forma letta dal backend. */
export const pacchetto = () => JSON.stringify(TAPPE.map((t) => ({ ...t, pena: t.pena ?? '', contrappasso: t.contrappasso ?? '', guida: t.guida ?? '', scena: DIALOGHI[t.id] })), null, 1) + '\n'
