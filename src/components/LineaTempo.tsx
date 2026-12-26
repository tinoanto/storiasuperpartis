import { useEffect, useRef, useState } from 'react'
import type { Evento } from '../lib/schema'
import { formattaAnno, posizione, siSovrappone, sposta, tacche, TUTTO, zoom, type Intervallo } from '../lib/tempo'

const RIGA = 30
const PERIODI: [string, Intervallo][] = [
  ['Tutto', TUTTO],
  ['Prima del 3000 a.C.', { da: TUTTO.da, a: -3000 }],
  ['3000 a.C. – 500', { da: -3000, a: 500 }],
  ['500 – 1500', { da: 500, a: 1500 }],
  ['1500 – 1800', { da: 1500, a: 1800 }],
  ['1800 – 1945', { da: 1800, a: 1945 }],
  ['Dal 1945', { da: 1945, a: TUTTO.a }],
]

interface Props {
  eventi: Evento[]
  periodo: Intervallo
  setPeriodo: (p: Intervallo | ((p: Intervallo) => Intervallo)) => void
  attivo: string | null
  setAttivo: (id: string | null) => void
}

export function LineaTempo({ eventi, periodo, setPeriodo, attivo, setAttivo }: Props) {
  const pista = useRef<HTMLDivElement>(null)
  const [larghezza, setLarghezza] = useState(800)
  const tratto = useRef<{ x: number; mosso: boolean } | null>(null)

  useEffect(() => {
    const o = new ResizeObserver(([r]) => { if (r.contentRect.width) setLarghezza(r.contentRect.width) })
    o.observe(pista.current!)
    return () => o.disconnect()
  }, [])

  // Ogni evento va nella prima riga libera, con l'etichetta a sinistra se a destra non c'è posto.
  const righe: [number, number][][] = []
  const posti = eventi.filter((e) => siSovrappone(e, periodo)).map((e) => {
    const x1 = Math.max(0, posizione(e.inizio, periodo)) * larghezza
    const x2 = Math.max(x1 + 10, Math.min(1, posizione(e.fine, periodo)) * larghezza)
    const testo = Math.min(e.titolo.length * 7.1 + 14, larghezza * 0.8)
    const aSinistra = x2 + testo > larghezza && x1 > larghezza - x2
    const da = aSinistra ? x1 - testo : x1
    const a = aSinistra ? x2 : x2 + testo
    let riga = righe.findIndex((r) => r.every(([p, q]) => a < p || da > q))
    if (riga < 0) riga = righe.push([]) - 1
    righe[riga].push([da, a])
    return { e, x1, x2, aSinistra, riga, testo }
  })

  const muovi = (e: React.PointerEvent) => {
    const t = tratto.current
    if (!t) return
    const dx = e.clientX - t.x
    if (!t.mosso && Math.abs(dx) < 6) return
    if (!t.mosso) { t.mosso = true; pista.current!.setPointerCapture(e.pointerId) }
    t.x = e.clientX
    setPeriodo((p) => sposta(p, -dx / larghezza))
  }

  return (
    <section className="tempo" aria-label="Linea del tempo">
      <div className="tempo-testa">
        <p><b>{formattaAnno(periodo.da)} – {formattaAnno(periodo.a)}</b></p>
        <div className="comandi">
          <button type="button" onClick={() => setPeriodo((p) => sposta(p, -0.3))} aria-label="Vai indietro nel tempo">←</button>
          <button type="button" onClick={() => setPeriodo((p) => sposta(p, 0.3))} aria-label="Vai avanti nel tempo">→</button>
          <button type="button" onClick={() => setPeriodo((p) => zoom(p, 0.6))} aria-label="Restringi il periodo">+</button>
          <button type="button" onClick={() => setPeriodo((p) => zoom(p, 1 / 0.6))} aria-label="Allarga il periodo">−</button>
        </div>
      </div>
      <div ref={pista} className="pista" style={{ height: Math.max(4, righe.length) * RIGA + 34 }}
        onPointerDown={(e) => { if (!e.button) tratto.current = { x: e.clientX, mosso: false } }}
        onPointerMove={muovi} onPointerUp={() => { setTimeout(() => { tratto.current = null }) }}
        onPointerCancel={() => { tratto.current = null }} onPointerLeave={() => { if (!tratto.current?.mosso) tratto.current = null }}
        onClickCapture={(e) => { if (tratto.current?.mosso) { e.preventDefault(); e.stopPropagation() } }}>
        {tacche(periodo, larghezza).map((y) => (
          <span key={y} className="tacca" style={{ left: posizione(y, periodo) * larghezza }}><span>{formattaAnno(y)}</span></span>
        ))}
        {posti.map(({ e, x1, x2, aSinistra, riga, testo }) => (
          <a key={e.id} href={`#evento-${e.id}`} draggable={false} className={`barra ${attivo === e.id ? 'attivo' : ''} ${aSinistra ? 'sinistra' : ''}`}
            style={{ top: riga * RIGA + 4, [aSinistra ? 'right' : 'left']: aSinistra ? larghezza - x2 : x1 }}
            onMouseEnter={() => setAttivo(e.id)} onMouseLeave={() => setAttivo(null)} onFocus={() => setAttivo(e.id)} onBlur={() => setAttivo(null)}>
            <span className="durata" style={{ width: x2 - x1 }} />
            <span className="nome" style={{ maxWidth: testo }}>{e.titolo}</span>
          </a>
        ))}
      </div>
      <div className="periodi" role="group" aria-label="Periodi">
        {PERIODI.map(([nome, p]) => (
          <button key={nome} type="button" aria-pressed={p.da === periodo.da && p.a === periodo.a} onClick={() => setPeriodo(p)}>{nome}</button>
        ))}
      </div>
    </section>
  )
}
