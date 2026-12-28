import { IconAdjustmentsHorizontal, IconPlayerStop, IconVolume } from '@tabler/icons-react'
import { useId, useState } from 'react'
import { assegnaVoci, preferisci, pregio, RITMI, usePreferenze, useVoci, type Ritmo } from '../voce'

/** Nome breve: "Elsa, online" invece di "Microsoft Elsa Online (Natural) - Italian (Italy)". */
const breve = (n: string) => n.replace(/^Microsoft /, '').replace(/ Online \(Natural\).*$/, ', online').replace(/ - Italian.*$/, '')

function Regola() {
  const voci = useVoci()
  const p = usePreferenze()
  const id = useId()
  const auto = assegnaVoci(voci, { nome: '', distinte: false })?.Narratore
  return (
    <div className="regola">
      <label htmlFor={`${id}v`}>Voce</label>
      <select id={`${id}v`} className="form-select" value={voci.some((v) => v.name === p.nome) ? p.nome : ''} onChange={(e) => preferisci({ nome: e.target.value })}>
        <option value="">{auto ? `Automatica: ${breve(auto.name)}` : 'Nessuna voce italiana'}</option>
        {voci.map((v) => <option key={v.voiceURI} value={v.name}>{breve(v.name)}</option>)}
      </select>
      <label htmlFor={`${id}r`}>Ritmo</label>
      <select id={`${id}r`} className="form-select" value={p.ritmo} onChange={(e) => preferisci({ ritmo: e.target.value as Ritmo })}>
        {Object.entries(RITMI).map(([k, r]) => <option key={k} value={k}>{r.nome}</option>)}
      </select>
      <label className="spunta"><input type="checkbox" checked={p.distinte} onChange={(e) => preferisci({ distinte: e.target.checked })} /> Una voce diversa per ogni personaggio</label>
      {auto && pregio(auto) < 4 && <p className="nota">Questo browser ha solo voci del sistema. In Edge c’è Elsa online, più naturale.</p>}
    </div>
  )
}

export default function Ascolta({ attiva, muta, avvia, ferma, nome = 'Ascolta' }: { attiva: boolean; muta: boolean; avvia: () => void; ferma: () => void; nome?: string }) {
  const [aperta, setAperta] = useState(false)
  return (
    <div className="ascolta">
      <button type="button" className="btn" onClick={attiva ? ferma : avvia}>
        {attiva ? <IconPlayerStop size={18} /> : <IconVolume size={18} />}<span>{attiva ? 'Ferma' : nome}</span>
      </button>
      <button type="button" className="tasto" aria-label="Voce e ritmo" title="Voce e ritmo" aria-expanded={aperta} onClick={() => setAperta((a) => !a)}><IconAdjustmentsHorizontal size={20} /></button>
      {attiva && muta && <span className="nota" role="status">Su questo dispositivo non trovo una voce italiana: il testo scorre in silenzio.</span>}
      {aperta && <Regola />}
    </div>
  )
}
