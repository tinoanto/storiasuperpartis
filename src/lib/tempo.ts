/**
 * Scala temporale logaritmica: lo spazio dato a un anno diminuisce con la distanza dal presente.
 * Senza, tre milioni di anni di storia schiaccerebbero gli ultimi cinque secoli in pochi pixel.
 */
export interface Intervallo { da: number; a: number }

const RIFERIMENTO = 2052
export const TUTTO: Intervallo = { da: -3400000, a: 2027 }
const MINIMO = 0.03

const u = (anno: number) => -Math.log(RIFERIMENTO - anno)
const anno = (x: number) => RIFERIMENTO - Math.exp(-x)

export const posizione = (y: number, i: Intervallo) => (u(y) - u(i.da)) / (u(i.a) - u(i.da))

function limita(da: number, a: number): Intervallo {
  const min = u(TUTTO.da)
  const max = u(TUTTO.a)
  const ampiezza = Math.min(max - min, Math.max(MINIMO, a - da))
  const centro = (da + a) / 2
  const inizio = Math.min(max - ampiezza, Math.max(min, centro - ampiezza / 2))
  // Gli estremi restano esatti: gli arrotondamenti non devono tagliare eventi ai bordi.
  const togli = (x: number, estremo: number, valore: number) => (Math.abs(x - estremo) < 1e-9 ? valore : anno(x))
  return { da: togli(inizio, min, TUTTO.da), a: togli(inizio + ampiezza, max, TUTTO.a) }
}

/** fattore < 1 avvicina, > 1 allontana. */
export function zoom(i: Intervallo, fattore: number): Intervallo {
  const c = (u(i.da) + u(i.a)) / 2
  const meta = ((u(i.a) - u(i.da)) / 2) * fattore
  return limita(c - meta, c + meta)
}

/** Sposta di una frazione della finestra visibile. */
export function sposta(i: Intervallo, frazione: number): Intervallo {
  const d = (u(i.a) - u(i.da)) * frazione
  return limita(u(i.da) + d, u(i.a) + d)
}

export const siSovrappone = (e: { inizio: number; fine: number }, i: Intervallo) => e.fine >= i.da && e.inizio <= i.a

export function formattaAnno(valore: number): string {
  const n = Math.round(valore) || 1
  const cifre = String(Math.abs(n))
  const testo = cifre.length > 4 ? cifre.replace(/\B(?=(\d{3})+$)/g, '.') : cifre
  return n < 0 ? `${testo} a.C.` : testo
}

/** Tacche "tonde" distribuite con una distanza minima in pixel. */
export function tacche(i: Intervallo, larghezza: number, distanza = 74): number[] {
  const scelte: { y: number; x: number }[] = []
  for (const passo of [1000000, 500000, 100000, 50000, 10000, 5000, 1000, 500, 100, 50, 10, 5, 1]) {
    // Oltre un certo numero di candidati il passo è troppo fitto per l'intervallo antico: si parte da più tardi.
    const primo = Math.max(Math.ceil(i.da / passo), Math.floor(i.a / passo) - 300)
    for (let k = primo; k * passo <= i.a; k++) {
      const y = k * passo || 1
      if (y < i.da || y > i.a) continue
      const x = posizione(y, i) * larghezza
      if (x < 38 || x > larghezza - 24) continue
      if (scelte.every((s) => Math.abs(s.x - x) >= distanza)) scelte.push({ y, x })
    }
  }
  return scelte.sort((a, b) => a.x - b.x).map((s) => s.y)
}
