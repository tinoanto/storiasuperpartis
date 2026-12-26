import { useState, type Dispatch, type SetStateAction } from 'react'
import { NOMI_AREE, NOMI_CERTEZZE, NOMI_TEMI } from '../lib/etichette'
import { filtra, SENZA_FILTRI, type Filtri } from '../lib/filtri'
import type { Evento } from '../lib/schema'
import { TUTTO } from '../lib/tempo'
import { Certezza } from './Certezza'
import { Copertura } from './Copertura'
import { LineaTempo } from './LineaTempo'
import { Mappa } from './Mappa'

type Gruppo = 'aree' | 'temi' | 'certezze'
interface Props { eventi: Evento[]; filtri: Filtri; setFiltri: Dispatch<SetStateAction<Filtri>> }

export function Esplora({ eventi, filtri, setFiltri }: Props) {
  const [attivo, setAttivo] = useState<string | null>(null)
  const visibili = filtra(eventi, filtri)
  // La linea del tempo mostra anche ciò che è fuori dal periodo, per poterci arrivare.
  const senzaPeriodo = filtra(eventi, { ...filtri, periodo: TUTTO })
  const scelti = filtri.aree.length + filtri.temi.length + filtri.certezze.length
  const filtrato = scelti > 0 || filtri.periodo !== TUTTO

  const gruppo = <K extends string>(chiave: Gruppo, titolo: string, nomi: Record<K, string>, conta: (v: K) => number) => (
    <fieldset>
      <legend>{titolo}</legend>
      {(Object.keys(nomi) as K[]).map((v) => {
        const lista = filtri[chiave] as string[]
        const n = conta(v)
        return (
          <label key={v} className={n ? '' : 'vuoto'}>
            <input type="checkbox" checked={lista.includes(v)} disabled={!n}
              onChange={() => setFiltri((f) => ({ ...f, [chiave]: lista.includes(v) ? lista.filter((x) => x !== v) : [...lista, v] }))} />
            <span>{nomi[v]}</span>
            <span className="conta">{n}</span>
          </label>
        )
      })}
    </fieldset>
  )

  return (
    <div className="esplora">
      <h1 className="solo-lettore">Esplora la storia</h1>
      <Copertura eventi={eventi} />
      <details className="filtri" open={matchMedia('(min-width: 760px)').matches || undefined}>
        <summary>Filtri{scelti ? ` (${scelti})` : ''}</summary>
        {gruppo('aree', 'Area', NOMI_AREE, (a) => eventi.filter((e) => e.aree.includes(a)).length)}
        {gruppo('temi', 'Tema', NOMI_TEMI, (t) => eventi.filter((e) => e.temi.includes(t)).length)}
        {gruppo('certezze', 'Certezza', NOMI_CERTEZZE, (c) => eventi.filter((e) => e.certezza.livello === c).length)}
      </details>
      <div className="centro">
        <Mappa eventi={visibili} attivo={attivo} setAttivo={setAttivo} />
        <LineaTempo eventi={senzaPeriodo} periodo={filtri.periodo} attivo={attivo} setAttivo={setAttivo}
          setPeriodo={(p) => setFiltri((f) => ({ ...f, periodo: typeof p === 'function' ? p(f.periodo) : p }))} />
      </div>
      <section className="elenco" aria-label="Eventi">
        <div className="elenco-testa">
          <p aria-live="polite">{visibili.length === 1 ? '1 evento' : `${visibili.length} eventi`}</p>
          {filtrato && <button type="button" onClick={() => setFiltri(SENZA_FILTRI)}>Azzera filtri</button>}
        </div>
        {!visibili.length && <p className="nessuno">Nessun evento corrisponde a questi filtri. Il prototipo contiene solo {eventi.length} schede: prova ad allargare il periodo o l’area.</p>}
        <ul>
          {visibili.map((e) => (
            <li key={e.id} className={attivo === e.id ? 'attivo' : ''} onMouseEnter={() => setAttivo(e.id)} onMouseLeave={() => setAttivo(null)}>
              <a href={`#evento-${e.id}`} onFocus={() => setAttivo(e.id)} onBlur={() => setAttivo(null)}>
                <span className="data">{e.dataTesto}</span>
                <h2>{e.titolo}</h2>
                <span className="parti">{e.prospettive.map((p) => p.parte).join(' / ')}</span>
                <Certezza livello={e.certezza.livello} />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
