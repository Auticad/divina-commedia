import { IconCheck, IconLink } from '@tabler/icons-react'
import { useEffect, useState } from 'react'
import { STATICA } from '../api'

/** Dal PC si copia l'indirizzo del sito pubblico: quello locale non si aprirebbe a nessun altro. */
const CASA = STATICA ? location.href.split('#')[0] : 'https://auticad.github.io/divina-commedia/'

/** via: il percorso dentro l'app, per esempio /canti/inferno/5?v=97-142 */
export default function CopiaLink({ via, nome, scritta }: { via: string; nome: string; scritta?: string }) {
  const [esito, setEsito] = useState<'copiato' | 'no' | null>(null)
  useEffect(() => { if (esito !== 'copiato') return; const t = setTimeout(() => setEsito(null), 2000); return () => clearTimeout(t) }, [esito])
  const link = `${CASA}#${via}`
  return (
    <span className="copia">
      <button type="button" className={scritta ? 'btn' : 'tasto'} aria-label={`Copia il link: ${nome}`} title="Copia il link"
        onClick={() => { (navigator.clipboard?.writeText(link) ?? Promise.reject(new Error())).then(() => setEsito('copiato'), () => setEsito('no')) }}>
        {esito === 'copiato' ? <IconCheck size={19} /> : <IconLink size={19} />}{scritta && <span>{esito === 'copiato' ? 'Copiato' : scritta}</span>}
      </button>
      <span role="status">{esito === 'copiato' ? (scritta ? '' : 'Copiato') : esito === 'no' ? <input readOnly value={link} aria-label="Link da copiare" onFocus={(e) => e.target.select()} /> : ''}</span>
    </span>
  )
}
