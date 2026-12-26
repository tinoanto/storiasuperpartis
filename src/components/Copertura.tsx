import { CATALOGO_CONFLITTI, copertura } from '../lib/copertura'
import type { Evento } from '../lib/schema'

export function Copertura({ eventi }: { eventi: Evento[] }) {
  const { piene, totali, guerre } = copertura(eventi)
  return (
    <section className="copertura" aria-label="Quanta storia c’è nell’app">
      <p className="copertura-numero"><b>{eventi.length}</b> eventi raccontati</p>
      <p>
        Una parte minuscola della storia umana. Tra il {CATALOGO_CONFLITTI.da} e il {CATALOGO_CONFLITTI.a} un solo catalogo conta {CATALOGO_CONFLITTI.totale.toLocaleString('it-IT', { useGrouping: 'always' })} conflitti: qui le schede di guerra di quel periodo sono {guerre}.
      </p>
      <p className="copertura-vuoti">
        {totali - piene} combinazioni di area ed epoca su {totali} non hanno ancora nessuna scheda. <a href="#metodo">Che cosa manca</a>
      </p>
    </section>
  )
}
