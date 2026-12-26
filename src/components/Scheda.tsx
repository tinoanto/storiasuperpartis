import { useState } from 'react'
import { NOMI_AREE, NOMI_RUOLI, NOMI_TEMI } from '../lib/etichette'
import type { Affermazione, Evento } from '../lib/schema'
import { Certezza } from './Certezza'

export function Scheda({ evento: e, eventi }: { evento: Evento; eventi: Evento[] }) {
  const [approfondita, setApprofondita] = useState(false)

  const Note = ({ ids }: { ids: string[] }) => (
    <span className="note">
      {ids.map((id) => {
        const n = e.fonti.findIndex((f) => f.id === id) + 1
        return (
          <button key={id} type="button" aria-label={`Fonte ${n}: ${e.fonti[n - 1].citazione}`} title={e.fonti[n - 1].citazione}
            onClick={() => {
              const voce = document.getElementById(`fonte-${id}`)
              voce?.scrollIntoView({ block: 'center' })
              voce?.focus({ preventScroll: true })
            }}>{n}</button>
        )
      })}
    </span>
  )
  const elenco = (voci: Affermazione[]) => (
    <ul className="voci">{voci.map((v) => <li key={v.testo}>{v.testo} <Note ids={v.fonti} /></li>)}</ul>
  )

  return (
    <article className="scheda">
      <a className="indietro" href="#esplora">← Tutti gli eventi</a>
      <header>
        <p className="data">{e.dataTesto}</p>
        <h1>{e.titolo}</h1>
        <p className="attacco">{e.inBreve}</p>
        <p className="meta">{e.periodoLocale}. {e.aree.map((a) => NOMI_AREE[a]).join(', ')}. {e.temi.map((t) => NOMI_TEMI[t]).join(', ')}.</p>
        <p className="stato">
          {e.stato === 'bozza-ai'
            ? <><b>Bozza AI, non revisionata.</b> Testo scritto da un’intelligenza artificiale. Nessuno storico lo ha ancora controllato.</>
            : <><b>Revisionata</b> da {e.revisore}.</>}
        </p>
        <div className="livelli" role="group" aria-label="Livello di lettura">
          <button type="button" aria-pressed={!approfondita} onClick={() => setApprofondita(false)}>Breve</button>
          <button type="button" aria-pressed={approfondita} onClick={() => setApprofondita(true)}>Approfondita</button>
        </div>
      </header>

      <section className="prospettive">
        <h2>Come lo racconta ogni parte</h2>
        <p className="avviso">Le frasi in evidenza riassumono il punto di vista di ciascuno. Non sono citazioni.</p>
        <div className="colonne" style={{ '--parti': e.prospettive.length } as React.CSSProperties}>
          {e.prospettive.map((p) => (
            <section key={p.parte} className={`parte ruolo-${p.ruolo}`}>
              <p className="ruolo">{NOMI_RUOLI[p.ruolo]}</p>
              <h3>{p.parte}</h3>
              <p className="sintesi">{p.sintesi}</p>
              {approfondita && <p>{p.racconto}</p>}
              {approfondita && <p className="interessi"><b>Interessi in gioco.</b> {p.interessi}</p>}
              <Note ids={p.fonti} />
            </section>
          ))}
        </div>
      </section>

      <div className="corpo">
        <section>
          <h2>Che cosa sappiamo</h2>
          {elenco(e.fatti)}
        </section>
        <section>
          <h2>Valutazione</h2>
          <p className="giudizio"><Certezza livello={e.certezza.livello} /> {e.certezza.motivazione}</p>
          <h3>Su cosa c’è largo accordo</h3>
          {elenco(e.valutazione.consenso)}
          {approfondita && <>
            <h3>Su cosa si discute</h3>
            {elenco(e.valutazione.contesi)}
          </>}
        </section>
        {approfondita ? <>
          {e.valutazione.miti.length > 0 && (
            <section>
              <h2>Miti da correggere</h2>
              <dl className="miti">
                {e.valutazione.miti.map((m) => <div key={m.mito}><dt>«{m.mito}»</dt><dd>{m.realta} <Note ids={m.fonti} /></dd></div>)}
              </dl>
            </section>
          )}
          <section>
            <h2>Chi non sentiamo</h2>
            <p>{e.vociMancanti}</p>
          </section>
          <section>
            <h2>Conseguenze</h2>
            <h3>Subito</h3>
            {elenco(e.conseguenze.breve)}
            <h3>Nel tempo</h3>
            {elenco(e.conseguenze.lungo)}
          </section>
          {e.collegati.length > 0 && (
            <section>
              <h2>Da confrontare con</h2>
              <ul className="collegati">
                {e.collegati.map((c) => <li key={c.id}><a href={`#evento-${c.id}`}>{eventi.find((x) => x.id === c.id)!.titolo}</a> {c.nota}</li>)}
              </ul>
            </section>
          )}
        </> : <button type="button" className="continua" onClick={() => setApprofondita(true)}>Leggi miti, voci mancanti e conseguenze</button>}
        <section>
          <h2>Fonti</h2>
          <ol className="fonti">
            {e.fonti.map((f) => (
              <li key={f.id} id={`fonte-${f.id}`} tabIndex={-1}>
                {f.citazione}. {f.nota && <span className="nota">{f.nota}</span>}
                <span className="tipo">Fonte {f.tipo}. {f.riscontrata ? 'Opera riscontrata, testo non controllato.' : 'Citazione da verificare.'}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  )
}
