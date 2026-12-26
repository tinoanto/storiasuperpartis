import programma from 'virtual:programma'
import type { Evento } from '../lib/schema'

export function Copertura({ eventi }: { eventi: Evento[] }) {
  const totale = programma.reduce((n, p) => n + p.eventi.length, 0)
  return (
    <section className="copertura" aria-label="Quanta storia c’è nell’app">
      <p className="copertura-numero"><b>{eventi.length}</b> dei {totale} principali eventi raccontati</p>
      <progress value={eventi.length} max={totale} aria-label="Eventi raccontati sul totale in programma" />
      <p>L’elenco è una nostra scelta: la storia umana è molto più grande. <a href="#epoche">Vedi epoca per epoca</a></p>
    </section>
  )
}
