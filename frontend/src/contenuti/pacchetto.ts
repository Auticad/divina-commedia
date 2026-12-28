import { CANTI } from './canti'
import { DIALOGHI } from './dialoghi'
import { CANTICHE, TAPPE } from './indice'

/** Le tappe con le loro scene, nella forma letta dal backend. */
export const pacchetto = () => JSON.stringify(TAPPE.map((t) => ({ ...t, pena: t.pena ?? '', contrappasso: t.contrappasso ?? '', guida: t.guida ?? '', scena: DIALOGHI[t.id] })), null, 1) + '\n'

/** L'indice dei cento canti, con cui il backend risponde alle domande su tutto il poema. */
export const indiceCanti = () => JSON.stringify(CANTICHE.flatMap((c) => CANTI[c.id].map((k, n) => ({
  cantica: c.id, canto: n + 1, argomento: k.argomento, temi: k.temi, voci: k.voci.map((v) => ({ nome: v.nome, altri: v.altri ?? [], chi: v.chi, da: v.da, a: v.a })),
}))), null, 1) + '\n'
