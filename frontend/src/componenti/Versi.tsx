/** Versi numerati ogni tre, con le terzine rientrate come nelle edizioni a stampa. */
export default function Versi({ versi, da = 1, evidenzia, ancore = true, numeri = true }: { versi: string[]; da?: number; evidenzia?: [number, number]; ancore?: boolean; numeri?: boolean }) {
  return (
    <ol className="versi">
      {versi.map((v, i) => {
        const n = da + i
        const testa = n % 3 === 1
        const scelto = evidenzia && n >= evidenzia[0] && n <= evidenzia[1]
        return (
          <li key={n} id={ancore ? `v${n}` : undefined} value={n} className={`${testa ? 'testa' : ''}${scelto ? ' scelto' : ''}`}>
            <span className="numero" aria-hidden="true">{numeri && n % 3 === 0 ? n : ''}</span>{v}
          </li>
        )
      })}
    </ol>
  )
}
