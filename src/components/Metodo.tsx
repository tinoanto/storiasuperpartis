import { NOMI_AREE } from '../lib/etichette'
import { AREE, type Evento } from '../lib/schema'

export function Metodo({ eventi }: { eventi: Evento[] }) {
  const fonti = eventi.flatMap((e) => e.fonti)
  const riscontrate = fonti.filter((f) => f.riscontrata).length
  const bozze = eventi.filter((e) => e.stato === 'bozza-ai').length
  return (
    <article className="scheda metodo">
      <header>
        <h1>Come lavoriamo</h1>
        <p className="attacco">Superpartes non vuol dire dare ragione a metà a tutti. Vuol dire ascoltare ogni parte, dichiarare le prove e dire quando una versione è falsa.</p>
      </header>
      <div className="corpo">
        <section>
          <h2>Le regole di ogni scheda</h2>
          <ul className="voci">
            <li>Almeno due prospettive, ciascuna con il proprio ruolo, i propri interessi e le proprie fonti. Non solo vincitori e sconfitti: anche vittime, terze parti e osservatori.</li>
            <li>Fatti, racconti e valutazione restano separati.</li>
            <li>Ogni fatto e ogni giudizio rimanda ad almeno una fonte. Serve almeno una fonte primaria e una secondaria.</li>
            <li>Quando le prove sono schiaccianti la scheda lo dice. Propaganda e negazione sono riportate come tali.</li>
            <li>Chi non ha lasciato testimonianze viene nominato.</li>
          </ul>
        </section>
        <section>
          <h2>Quanto fidarsi oggi</h2>
          <p>Questo è un prototipo. {bozze} schede su {eventi.length} sono bozze scritte da un’intelligenza artificiale e non riviste da storici. Per {riscontrate} fonti su {fonti.length} una ricerca in rete ha confermato che l’opera esiste. Non significa che dica proprio ciò che la scheda le attribuisce: nessuna è stata letta per intero, e questo controllo spetta a uno storico. Non usare le schede come riferimento per studio o pubblicazioni.</p>
        </section>
        <section>
          <h2>Che cosa manca</h2>
          <p>La raccolta è molto parziale. Mostrare le lacune aiuta a non scambiare le schede presenti per tutta la storia.</p>
          <table>
            <thead><tr><th scope="col">Area</th><th scope="col">Schede</th></tr></thead>
            <tbody>
              {AREE.map((a) => {
                const n = eventi.filter((e) => e.aree.includes(a)).length
                return <tr key={a}><th scope="row">{NOMI_AREE[a]}</th><td><span className="quota" style={{ width: `${n * 1.5}rem` }} />{n}</td></tr>
              })}
            </tbody>
          </table>
          <p>Un evento può appartenere a più aree. Per ora la raccolta si ferma al 2000 e l’evento più recente è del 1945.</p>
        </section>
      </div>
    </article>
  )
}
