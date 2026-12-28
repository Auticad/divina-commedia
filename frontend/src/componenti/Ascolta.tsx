import { IconPlayerStop, IconVolume } from '@tabler/icons-react'

export default function Ascolta({ attiva, muta, avvia, ferma, nome = 'Ascolta' }: { attiva: boolean; muta: boolean; avvia: () => void; ferma: () => void; nome?: string }) {
  return (
    <div className="ascolta">
      <button type="button" className="btn" onClick={attiva ? ferma : avvia}>
        {attiva ? <IconPlayerStop size={18} /> : <IconVolume size={18} />}<span>{attiva ? 'Ferma' : nome}</span>
      </button>
      {attiva && muta && <span className="nota" role="status">Su questo dispositivo non trovo una voce italiana: il testo scorre in silenzio.</span>}
    </div>
  )
}
