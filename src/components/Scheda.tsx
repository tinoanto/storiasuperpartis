import { useState } from 'react'
import { NOMI_AREE, NOMI_FRASI, NOMI_RUOLI, NOMI_TEMI } from '../lib/etichette'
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
        {e.aggiornataAl && <p className="incorso">Evento in corso. Scheda aggiornata al {e.aggiornataAl}: cifre e giudizi possono cambiare.</p>}
        <p className="attacco">{e.inBreve}</p>
        <p className="meta">{e.periodoLocale}. {e.aree.map((a) => NOMI_AREE[a]).join(', ')}. {e.temi.map((t) => NOMI_TEMI[t]).join(', ')}.</p>
        <div className="livelli" role="group" aria-label="Livello di lettura">
          <button type="button" aria-pressed={!approfondita} onClick={() => setApprofondita(false)}>Breve</button>
          <button type="button" aria-pressed={approfondita} onClick={() => setApprofondita(true)}>Approfondita</button>
        </div>
      </header>

      {e.antefatti && (
        <section className="antefatti">
          <h2>Prima</h2>
          <ol>
            {e.antefatti.map((a) => (
              <li key={a.quando}>
                <strong>{a.quando}</strong>
                <p>{a.testo} <Note ids={a.fonti} />{a.evento && <> <a href={`#evento-${a.evento}`}>Leggi la scheda</a></>}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="potere">
        <h2>Chi aveva la forza, chi la subì</h2>
        <dl>
          <div><dt>Il rapporto di forza</dt><dd>{e.potere.rapporto}</dd></div>
          <div><dt>La giustificazione data</dt><dd>{e.potere.giustificazione}</dd></div>
          <div><dt>Che cosa mostrano i fatti</dt><dd>{e.potere.riscontro} <Note ids={e.potere.fonti} /></dd></div>
        </dl>
      </section>

      <section className="potere bilancio">
        <h2>Chi ci guadagnò, chi patì di più, chi prevalse</h2>
        <dl>
          <div><dt>Chi ne trasse vantaggio</dt><dd>{e.bilancio.vantaggio}</dd></div>
          <div><dt>Chi subì i danni peggiori</dt><dd>{e.bilancio.danno}</dd></div>
          <div><dt>Chi prevalse</dt><dd>{e.bilancio.prevale} <Note ids={e.bilancio.fonti} /></dd></div>
        </dl>
      </section>

      <section className="prospettive">
        <h2>Le ragioni di ogni parte</h2>
        <p className="avviso">La frase in evidenza può essere una citazione, una frase attribuita o una sintesi nostra: lo dice la riga sotto. Le colonne hanno la stessa larghezza, le responsabilità no.</p>
        <div className={`colonne ${e.prospettive.length > 5 ? 'due-file' : ''}`} style={{ '--parti': e.prospettive.length > 5 ? 3 : e.prospettive.length, '--righe': approfondita ? 8 : 7 } as React.CSSProperties}>
          {e.prospettive.map((p) => (
            <section key={p.parte} className={`parte ruolo-${p.ruolo}`}>
              <p className="ruolo">{NOMI_RUOLI[p.ruolo]}</p>
              <h3>{p.parte}</h3>
              <div className="frase">
                <p className="sintesi">{p.frase === 'sintesi' ? p.sintesi : `«${p.sintesi}»`}</p>
                <p className="tipo-frase">{NOMI_FRASI[p.frase]}{p.frase === 'attribuita' && !p.verificaFrase && ', non riscontrata in rete'}{p.verificaFrase && <> · <a href={p.verificaFrase} target="_blank" rel="noreferrer" aria-label={`Riscontro in rete della frase: ${p.parte}`}>riscontro in rete</a></>}</p>
              </div>
              {p.motivi ? <>
                <div className="motivo"><h4>Obiettivi</h4><p>{p.motivi.obiettivi}</p></div>
                <div className="motivo"><h4>Timori</h4><p>{p.motivi.timori}</p></div>
                <div className="motivo"><h4>Convinzioni</h4><p>{p.motivi.convinzioni}</p></div>
              </> : <div className="motivo osserva"><h4>Perché se ne occupa</h4><p>{p.interessi}</p></div>}
              {approfondita && (
                <div className="motivo"><h4>Che cosa raccontano le fonti</h4><p>{p.racconto}</p>{p.lente && <p className="lente">{p.lente}</p>}</div>
              )}
              <div className="origine">
                <h4>{p.voce === 'diretta' ? 'Fonti, con testimonianze proprie' : 'Fonti, tutte di altri'}</h4>
                <ul>
                  {p.fonti.map((id) => {
                    const f = e.fonti.find((x) => x.id === id)!
                    return <li key={id}><Note ids={[id]} /> <span>{f.citazione}</span></li>
                  })}
                </ul>
              </div>
            </section>
          ))}
        </div>
        <div className="intreccio">
          <h3>Come si arrivò a questo</h3>
          <p>{e.intreccio}</p>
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
        </> : <button type="button" className="continua" onClick={() => setApprofondita(true)}>Leggi miti, voci mancanti e conseguenze</button>}
        <section className="lettura">
          <h2>Una lettura che tiene conto di tutti</h2>
          {e.lettura.testo.map((t, i) => <p key={i}>{t} {i === e.lettura.testo.length - 1 && <Note ids={e.lettura.fonti} />}</p>)}
        </section>
        {e.collegati.length > 0 && (
          <section>
            <h2>Da confrontare con</h2>
            <ul className="collegati">
              {e.collegati.map((c) => <li key={c.id}><a href={`#evento-${c.id}`}>{eventi.find((x) => x.id === c.id)!.titolo}</a> {c.nota}</li>)}
            </ul>
          </section>
        )}
        <section>
          <h2>Tutte le fonti</h2>
          <p className="avviso">Sintesi scritta con l’intelligenza artificiale. Le opere esistono, ma non sono state consultate per intero: per un uso di studio, risali ai testi.</p>
          <ol className="fonti">
            {e.fonti.map((f) => (
              <li key={f.id} id={`fonte-${f.id}`} tabIndex={-1}>
                {f.citazione}. {f.nota && <span className="nota">{f.nota}</span>}
                <span className="tipo">{f.tipo === 'primaria' ? 'Fonte dell’epoca o testimonianza' : 'Studio storico'}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  )
}
