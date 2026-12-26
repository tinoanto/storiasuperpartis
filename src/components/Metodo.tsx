import { NOMI_AREE } from '../lib/etichette'
import { AREE, type Evento } from '../lib/schema'

export function Metodo({ eventi }: { eventi: Evento[] }) {
  return (
    <article className="scheda metodo">
      <header>
        <h1>Capire i motivi di tutti</h1>
        <p className="attacco">Ogni evento è raccontato attraverso le fonti di tutti gli attori, non solo dei vincitori, per capire che cosa mosse ciascuno.</p>
      </header>
      <div className="corpo">
        <section>
          <h2>Come leggere una scheda</h2>
          <ul className="voci">
            <li>Per ogni parte trovi obiettivi, timori e convinzioni, uno accanto all’altro, così puoi confrontarli.</li>
            <li>Per ogni parte è indicato se ha lasciato testimonianze proprie o se la conosciamo solo attraverso altri, a volte i suoi nemici.</li>
            <li>Anche le fonti hanno un motivo: la versione approfondita spiega perché raccontano l’evento in quel modo.</li>
            <li>Chi non ha lasciato voce viene nominato.</li>
            <li>In chiusura, una lettura d’insieme tiene conto di tutti i punti di vista e dice che cosa cambia mettendoli insieme.</li>
            <li>Capire non è giustificare. Quando una versione è propaganda o è falsa, la scheda lo dice.</li>
          </ul>
        </section>
        <section>
          <h2>Da dove vengono i testi</h2>
          <p>Le sintesi sono scritte con l’intelligenza artificiale. Le opere citate esistono, ma non sono state consultate per intero: possono esserci errori o semplificazioni. Per studio o pubblicazioni risali alle fonti elencate in fondo a ogni scheda.</p>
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
