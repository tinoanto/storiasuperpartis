import { AREE, type Area, type Evento } from './schema'

/** Ultimo anno escluso, così un evento non finisce in due epoche solo perché cade sul confine. */
export const EPOCHE = [
  { nome: 'Prima del 3000 a.C.', da: -Infinity, a: -3000 },
  { nome: '3000 a.C. – 500', da: -3000, a: 500 },
  { nome: '500 – 1500', da: 500, a: 1500 },
  { nome: '1500 – 1800', da: 1500, a: 1800 },
  { nome: '1800 – 1945', da: 1800, a: 1945 },
  { nome: 'Dal 1945', da: 1945, a: Infinity },
] as const

/** P. Brecke, Conflict Catalog: conflitti violenti con almeno 32 morti, 1400-2000. */
export const CATALOGO_CONFLITTI = { totale: 3708, da: 1400, a: 2000 }

/**
 * Un totale degli eventi storici non esiste: si misura quanta parte della griglia area per epoca
 * ha almeno una scheda, e si confrontano le guerre con un catalogo che le conta.
 */
export function copertura(eventi: Evento[]) {
  const griglia = AREE.map((area: Area) => ({
    area,
    conteggi: EPOCHE.map((p) => eventi.filter((e) => e.aree.includes(area) && e.fine >= p.da && e.inizio < p.a).length),
  }))
  const caselle = griglia.flatMap((r) => r.conteggi)
  return {
    griglia,
    piene: caselle.filter(Boolean).length,
    totali: caselle.length,
    guerre: eventi.filter((e) => e.temi.includes('guerre') && e.inizio >= CATALOGO_CONFLITTI.da && e.inizio <= CATALOGO_CONFLITTI.a).length,
  }
}
