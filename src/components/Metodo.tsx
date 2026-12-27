import { NOMI_AREE } from '../lib/etichette'
import { CATALOGO_CONFLITTI, copertura, EPOCHE } from '../lib/copertura'
import type { Evento } from '../lib/schema'

export function Metodo({ eventi }: { eventi: Evento[] }) {
  const { griglia, guerre } = copertura(eventi)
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
          <h2>Un solo metro per tutti</h2>
          <ul className="voci">
            <li>Le stesse domande valgono per ogni parte: che cosa voleva, che cosa temeva, quali prove ci sono, che cosa tace.</li>
            <li>Scegliere da dove comincia una storia è già prendere posizione. Quando un evento nasce da una storia lunga, la scheda parte da ciò che viene prima. Il contesto spiega, non assolve.</li>
            <li>Vincere una guerra non dà diritto sulla terra degli altri. Fede, bisogno, progresso e sicurezza possono spiegare una conquista, non legittimarla. Vale per ogni conquistatore, antico o recente.</li>
            <li>Difendere la propria terra è diverso dal prendere quella altrui. Anche chi si difende, però, non può colpire i civili: dirlo non serve a pareggiare i conti.</li>
            <li>Ogni scheda dice chi era più forte, come giustificò ciò che fece e se le prove reggono quella giustificazione. Quasi ogni crimine è stato presentato come difesa o necessità.</li>
            <li>Ogni scheda dice anche chi trasse vantaggio dall’evento, chi subì i danni peggiori e chi prevalse. Prevalere non vuol dire avere ragione.</li>
            <li>La memoria non è distribuita in modo giusto: di alcuni stermini si parla molto, di altri quasi mai. Lo spazio di una scheda non dipende dalla fama o dall’influenza di chi ha subito.</li>
            <li>I civili uccisi contano allo stesso modo, chiunque li abbia uccisi. Una causa giusta non cancella un crimine, e un crimine subito non ne giustifica un altro.</li>
            <li>La parola genocidio è nel titolo quando lo concludono un tribunale, un’inchiesta internazionale indipendente o la maggior parte degli storici. Un veto o il rifiuto di uno Stato non bastano a toglierla. La scheda dice sempre chi la contesta, con quali argomenti, e se un tribunale ha deciso.</li>
            <li>Ascoltare tutti non significa dividere la colpa in parti uguali: quando potere e responsabilità sono diversi, la scheda lo scrive.</li>
          </ul>
        </section>
        <section>
          <h2>Come pesiamo le fonti</h2>
          <ul className="voci">
            <li>Nessuna fonte è neutrale per natura. Contano di più i documenti nati prima della disputa, quelli con cui i responsabili si accusano da soli e gli studi indipendenti che arrivano allo stesso risultato con metodi diversi.</li>
            <li>Un’istituzione legata a una parte può dire il vero, ma da sola non basta: va confrontata con altre.</li>
            <li>Quando una fonte è di parte, o viene da uno Stato, un’associazione o un protagonista coinvolto, la nota accanto lo dice. Le note indicano da dove parla chi scrive, non che abbia torto.</li>
            <li>Quello che è provato e quello che è stimato vanno distinti. Una cifra incerta non rende incerto il fatto.</li>
            <li>Un fatto e l’uso politico che se ne fa sono due domande diverse. Smascherare il secondo non cancella il primo.</li>
          </ul>
        </section>
        <section>
          <h2>Le frasi in evidenza</h2>
          <ul className="voci">
            <li>Citazione: parole di una persona o di un documento, tradotte e a volte accorciate. Il link porta a una pagina trovata con una ricerca in rete che le riporta o ne parla. Non è un controllo sull’originale.</li>
            <li>Frase attribuita: tramandata, riferita da altri, di origine discussa o di cui non abbiamo trovato conferma in rete.</li>
            <li>Sintesi nostra: riassume una posizione. Nessuno l’ha pronunciata così, anche quando è scritta in prima persona.</li>
          </ul>
        </section>
        <section>
          <h2>Da dove vengono i testi</h2>
          <p>Le sintesi sono scritte con l’intelligenza artificiale. Le opere citate esistono, ma non sono state consultate per intero: possono esserci errori o semplificazioni. Per studio o pubblicazioni risali alle fonti elencate in fondo a ogni scheda.</p>
        </section>
        <section>
          <h2>Che cosa manca</h2>
          <p>La raccolta è molto parziale: {eventi.length} eventi. Nessuno ha mai contato tutti gli eventi storici, perché non esiste una regola condivisa su che cosa sia un evento. Una percentuale sul totale sarebbe inventata.</p>
          <p>Per farsi un’idea basta un solo genere di eventi. Il Conflict Catalog dello studioso americano P. Brecke elenca {CATALOGO_CONFLITTI.totale.toLocaleString('it-IT', { useGrouping: 'always' })} conflitti con almeno 32 morti tra il 1400 e il 2000, e il suo autore lo considera incompleto. Le schede di guerra iniziate in quegli anni sono qui {guerre}.</p>
          <p>La tabella mostra dove ci sono schede e dove no. Una casella vuota non vuol dire che lì non sia successo nulla.</p>
          <div className="scorri" tabIndex={0} role="region" aria-label="Schede per area ed epoca">
            <table className="griglia-copertura">
              <thead><tr><th scope="col">Area</th>{EPOCHE.map((p) => <th key={p.nome} scope="col">{p.nome}</th>)}</tr></thead>
              <tbody>
                {griglia.map((r) => (
                  <tr key={r.area}>
                    <th scope="row">{NOMI_AREE[r.area]}</th>
                    {r.conteggi.map((n, i) => <td key={EPOCHE[i].nome} className={n ? 'piena' : ''}>{n || <span aria-label="nessuna scheda">–</span>}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>Un evento può appartenere a più aree ed epoche. Le schede su eventi in corso indicano la data dell’ultimo aggiornamento.</p>
        </section>
      </div>
    </article>
  )
}
