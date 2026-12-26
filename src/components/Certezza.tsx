import { NOMI_CERTEZZE } from '../lib/etichette'
import type { Certezza as Livello } from '../lib/schema'

/** Barre piene per il livello; barra spezzata per gli eventi contesi. Il testo c'è sempre. */
export function Certezza({ livello }: { livello: Livello }) {
  const piene = { alto: 3, medio: 2, basso: 1, conteso: 0 }[livello]
  return (
    <span className="certezza">
      <svg viewBox="0 0 17 12" width="17" height="12" aria-hidden="true">
        {livello === 'conteso'
          ? <path d="M1 10 7 2M10 10l6-8" stroke="currentColor" strokeWidth="2.5" />
          : [0, 1, 2].map((i) => <rect key={i} x={i * 6} y={0.75} width="4" height="10.5" fill={i < piene ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1" />)}
      </svg>
      {NOMI_CERTEZZE[livello]}
    </span>
  )
}
