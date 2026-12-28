import { IconChevronLeft, IconChevronRight, IconList } from '@tabler/icons-react'
import { CANTICHE, TAPPE } from '../contenuti/indice'

/** La navigazione è la scala grafica di una carta antica: un segmento per tappa, piena fin dove sei arrivato. */
export default function Scala({ i, vai, elenco, tema }: { i: number | null; vai: (i: number) => void; elenco: () => void; tema?: number[] }) {
  // in un percorso le frecce passano da un nodo all'altro
  const prima = tema && i !== null ? tema.findLast((k) => k < i) : (i ?? 0) - 1
  const dopo = tema && i !== null ? tema.find((k) => k > i) : i === null ? 0 : i + 1
  return (
    <div className="scala">
      <button type="button" className="tasto" onClick={() => vai(prima!)} disabled={!i || prima === undefined} aria-label="Tappa precedente"><IconChevronLeft size={22} /></button>
      <div className="regolo">
        <div className="segmenti" aria-hidden="true">
          {TAPPE.map((t, k) => <span key={t.id} className={`${t.cantica}${i !== null && k <= i ? ' fatto' : ''}${k === i ? ' qui' : ''}${tema?.includes(k) ? ' nodo' : ''}`} />)}
        </div>
        <input type="range" min={0} max={TAPPE.length - 1} value={i ?? 0} onChange={(e) => vai(Number(e.target.value))} aria-label="Tappa del viaggio" aria-valuetext={i === null ? 'Viaggio non iniziato' : `${i + 1} di ${TAPPE.length}, ${TAPPE[i].luogo}`} />
        <div className="nomi" aria-hidden="true">
          {CANTICHE.map((c) => <span key={c.id} style={{ flexGrow: TAPPE.filter((t) => t.cantica === c.id).length }}>{c.nome}</span>)}
        </div>
      </div>
      <button type="button" className="tasto" onClick={elenco} aria-label="Elenco delle tappe"><IconList size={22} /></button>
      <button type="button" className="tasto" onClick={() => vai(dopo!)} disabled={dopo === undefined || dopo >= TAPPE.length} aria-label="Tappa successiva"><IconChevronRight size={22} /></button>
    </div>
  )
}
