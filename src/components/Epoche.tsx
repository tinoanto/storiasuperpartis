import programma from 'virtual:programma'
import type { Evento } from '../lib/schema'

export function Epoche({ eventi }: { eventi: Evento[] }) {
  const schede = new Map(eventi.map((e) => [e.id, e]))
  return (
    <article className="scheda epoche">
      <header>
        <h1>La storia, epoca per epoca</h1>
        <p className="attacco">I principali eventi dalle origini a oggi. Quelli con un collegamento sono già raccontati, gli altri sono in programma.</p>
        <p className="meta">L’elenco è una scelta redazionale e può crescere. Comprende anche eventi poco conosciuti, di ogni parte del mondo.</p>
      </header>
      {programma.map((p) => {
        const fatte = p.eventi.filter((v) => typeof v === 'string').length
        return (
          <section key={p.epoca}>
            <h2>{p.epoca}</h2>
            <p className="epoca-stato"><progress value={fatte} max={p.eventi.length} aria-label={`Eventi raccontati: ${p.epoca}`} /> {fatte} su {p.eventi.length}</p>
            <ul>
              {p.eventi.map((v) => {
                const e = typeof v === 'string' ? schede.get(v)! : undefined
                return e
                  ? <li key={e.id}><span className="data">{e.dataTesto}</span><a href={`#evento-${e.id}`}>{e.titolo}</a></li>
                  : typeof v !== 'string' && <li key={v.titolo} className="manca"><span className="data">{v.quando}</span><span>{v.titolo}<span className="solo-lettore"> (da raccontare)</span></span></li>
              })}
            </ul>
          </section>
        )
      })}
    </article>
  )
}
