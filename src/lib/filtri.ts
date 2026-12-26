import type { Area, Certezza, Evento, Tema } from './schema'
import { siSovrappone, TUTTO, type Intervallo } from './tempo'

export interface Filtri { periodo: Intervallo; aree: Area[]; temi: Tema[]; certezze: Certezza[] }
export const SENZA_FILTRI: Filtri = { periodo: TUTTO, aree: [], temi: [], certezze: [] }

/** Dentro un gruppo basta una corrispondenza; tra gruppi diversi servono tutte. */
export function filtra(eventi: Evento[], f: Filtri): Evento[] {
  return eventi.filter(
    (e) =>
      siSovrappone(e, f.periodo) &&
      (!f.aree.length || e.aree.some((a) => f.aree.includes(a))) &&
      (!f.temi.length || e.temi.some((t) => f.temi.includes(t))) &&
      (!f.certezze.length || f.certezze.includes(e.certezza.livello)),
  )
}
