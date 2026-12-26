import { useEffect, useMemo, useRef, useState } from 'react'
import { geoEqualEarth, geoGraticule10, geoPath } from 'd3-geo'
import { select } from 'd3-selection'
import { zoom, zoomIdentity, type ZoomBehavior } from 'd3-zoom'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import terre from 'world-atlas/land-110m.json'
import type { Evento } from '../lib/schema'
import { raggruppa } from '../lib/gruppi'

// Proiezione ad aree equivalenti: non ingrandisce le regioni lontane dall'equatore.
// Nessun confine: quelli odierni sarebbero fuorvianti per il passato.
const W = 960
const H = 468
const proiezione = geoEqualEarth().fitSize([W, H], { type: 'Sphere' })
const disegna = geoPath(proiezione)
const topologia = terre as unknown as Topology<{ land: GeometryCollection }>
const TERRE = disegna(feature(topologia, topologia.objects.land)) ?? ''
const SFERA = disegna({ type: 'Sphere' }) ?? ''
const GRIGLIA = disegna(geoGraticule10()) ?? ''

const posizione = (l: { lon: number; lat: number }) => proiezione([l.lon, l.lat])!
// Pixel sullo schermo tra due segni: sotto questa distanza si coprirebbero.
const DISTANZA = 28

interface Props { eventi: Evento[]; attivo: string | null; setAttivo: (id: string | null) => void }

export function Mappa({ eventi, attivo, setAttivo }: Props) {
  const svg = useRef<SVGSVGElement>(null)
  const comando = useRef<ZoomBehavior<SVGSVGElement, unknown>>(null)
  const [vista, setVista] = useState(zoomIdentity)
  const [scala, setScala] = useState(1)
  const [aperto, setAperto] = useState<string[]>([])
  const titolo = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const nodo = svg.current!
    const z = zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 12])
      .extent([[0, 0], [W, H]])
      .translateExtent([[0, 0], [W, H]])
      // La rotella e il dito singolo a scala 1 restano allo scorrimento della pagina.
      .filter((e: Event) => {
        if (e instanceof WheelEvent) return e.ctrlKey || e.metaKey
        if (window.TouchEvent && e instanceof TouchEvent) return e.touches.length > 1 || nodo.classList.contains('ingrandita')
        return !(e as MouseEvent).button
      })
      .on('zoom', (e) => setVista(e.transform))
    comando.current = z
    select(nodo).call(z)
    // I segni devono avere la stessa dimensione sullo schermo a ogni larghezza.
    const o = new ResizeObserver(([r]) => { if (r.contentRect.width) setScala(W / r.contentRect.width) })
    o.observe(nodo)
    return () => { o.disconnect(); select(nodo).on('.zoom', null) }
  }, [])

  // I pulsanti ingrandiscono verso il centro della vista; alla prima volta, verso gli eventi mostrati.
  const ingrandisci = (k: number) => {
    const punti = eventi.map((e) => proiezione([e.luoghi[0].lon, e.luoghi[0].lat])!)
    const media = (asse: 0 | 1) => punti.reduce((t, p) => t + p[asse], 0) / punti.length
    const fuoco: [number, number] | undefined = vista.k === 1 && punti.length ? [media(0), media(1)] : undefined
    select(svg.current!).call(comando.current!.scaleBy, k, fuoco)
  }
  const s = scala / vista.k
  // I segni troppo vicini per essere toccati uno a uno diventano un cerchio con il numero.
  const gruppi = useMemo(() => raggruppa(eventi, (e) => posizione(e.luoghi[0]), DISTANZA * s), [eventi, s])
  const elenco = eventi.filter((e) => aperto.includes(e.id))
  const apri = (g: Evento[]) => { setAperto(g.map((e) => e.id)); requestAnimationFrame(() => titolo.current?.focus()) }
  const avvicina = () => {
    const p = elenco.map((e) => posizione(e.luoghi[0]))
    const centro: [number, number] = [p.reduce((t, q) => t + q[0], 0) / p.length, p.reduce((t, q) => t + q[1], 0) / p.length]
    const z = comando.current!
    const nodo = select(svg.current!)
    nodo.call(z.scaleBy, 2.5).call(z.translateTo, ...centro)
    setAperto([])
  }
  const scelto = eventi.find((e) => e.id === attivo)

  return (
    <section className="mappa" aria-label="Mappa degli eventi">
      <svg ref={svg} viewBox={`0 0 ${W} ${H}`} className={vista.k > 1 ? 'ingrandita' : ''}>
        <g transform={vista.toString()}>
          <path d={SFERA} className="mare" />
          <path d={GRIGLIA} className="griglia" strokeWidth={0.6 * s} />
          <path d={TERRE} className="terre" />
          {gruppi.map(({ centro, voci }) => {
            const forma = `translate(${centro}) scale(${s})`
            const [e] = voci
            if (voci.length === 1) return (
              <a key={e.id} href={`#evento-${e.id}`} aria-label={`${e.titolo}, ${e.dataTesto}`} className="segno"
                onMouseEnter={() => setAttivo(e.id)} onMouseLeave={() => setAttivo(null)} onFocus={() => setAttivo(e.id)} onBlur={() => setAttivo(null)}>
                <g transform={forma}>
                  <circle r="14" className="bersaglio" />
                  <circle r="7" className="punto" />
                </g>
              </a>
            )
            return (
              <g key={e.id} role="button" tabIndex={0} aria-label={`${voci.length} eventi vicini: apri l’elenco`} className="segno gruppo" transform={forma}
                onClick={() => apri(voci)} onKeyDown={(k) => { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); apri(voci) } }}>
                <circle r="14" className="bersaglio" />
                <circle r="12" className="punto" />
                <text dy="0.35em">{voci.length}</text>
              </g>
            )
          })}
          {scelto && (() => {
            const punti = scelto.luoghi.map(posizione)
            return (
              <g className="segno attivo" pointerEvents="none">
                {punti.slice(1).map((p, i) => <line key={i} x1={punti[0][0]} y1={punti[0][1]} x2={p[0]} y2={p[1]} strokeWidth={1.2 * s} strokeDasharray={`${3 * s}`} />)}
                {punti.map((p, i) => <circle key={i} transform={`translate(${p}) scale(${s})`} r={i ? 4 : 7} className="punto" />)}
              </g>
            )
          })()}
        </g>
      </svg>
      {elenco.length > 0 && (
        <div className="vicini">
          <p ref={titolo} tabIndex={-1}><b>{elenco.length} eventi in quest’area</b></p>
          <ul>{elenco.map((e) => (
            <li key={e.id}><a href={`#evento-${e.id}`} onMouseEnter={() => setAttivo(e.id)} onMouseLeave={() => setAttivo(null)} onFocus={() => setAttivo(e.id)} onBlur={() => setAttivo(null)}>{e.titolo}</a> <span>{e.dataTesto}</span></li>
          ))}</ul>
          <button type="button" onClick={avvicina} disabled={vista.k >= 12}>Avvicina la mappa</button>
          <button type="button" onClick={() => setAperto([])}>Chiudi</button>
        </div>
      )}
      <p className="didascalia" aria-hidden="true">
        {scelto ? <><b>{scelto.titolo}</b> {scelto.luoghi.map((l) => l.nome).join(' · ')}</> : 'Coste attuali, senza confini. Aree in proporzione reale.'}
      </p>
      <div className="comandi">
        <button type="button" onClick={() => ingrandisci(1.8)} aria-label="Ingrandisci la mappa">+</button>
        <button type="button" onClick={() => ingrandisci(1 / 1.8)} disabled={vista.k <= 1} aria-label="Riduci la mappa">−</button>
      </div>
    </section>
  )
}
