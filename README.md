# Storia Superpartis

PWA in italiano che sintetizza le fonti storiche di tutte le parti, non solo dei vincitori, per far capire i motivi di ogni attore di un evento.

**Stato:** prototipo con 277 eventi. Le sintesi sono scritte con l'AI, senza consultare per intero le opere citate.

## Avvio

```sh
npm install
npm run dev      # sviluppo
npm test         # controlla schede, linea del tempo e filtri
npm run build    # sito statico in dist/, pubblicabile su qualsiasi hosting
```

Per provare installazione e uso offline: `npm run build && npm run preview`.

## Aggiungere o correggere una scheda

Ogni evento è un file in `contenuti/eventi/`, con nome uguale al suo `id`. Il modo più semplice è copiarne uno esistente.
Le regole sono in `src/lib/schema.ts`; se una scheda non le rispetta, test e build si fermano. In sintesi:

- almeno due prospettive, ciascuna con ruolo, fonti e motivi (obiettivi, timori, convinzioni);
- `antefatti` (facoltativo): che cosa viene prima, quando l’evento nasce da una storia lunga;
- `potere`: chi era più forte, quale giustificazione diede e che cosa mostrano le prove;
- `bilancio`: chi trasse vantaggio dall’evento, chi subì i danni peggiori e chi prevalse;
- `voce`: `diretta` se la parte ha lasciato testimonianze proprie, `altrui` se la conosciamo solo tramite altri;
- `lente` (facoltativo): perché le sue fonti raccontano l'evento in quel modo;
- `aggiornataAl` (solo eventi in corso): data dell'ultimo aggiornamento;
- `lettura`: chiusura che tiene conto di tutti i punti di vista, senza fingere che le responsabilità siano pari;
- `intreccio`: come i motivi delle parti si scontrarono;
- ogni fatto e ogni giudizio cita almeno una fonte dell'elenco;
- almeno una fonte primaria e una secondaria, e nessuna fonte mai citata;
- anni a.C. negativi (`-1274`), l'anno 0 non esiste.

`contenuti/programma.yaml` elenca i principali eventi di ogni epoca. Quando una scheda è pronta, sostituisci lì la voce con il suo `id`: se una scheda manca dall’elenco, test e build si fermano.

## Struttura

- `src/components/`: mappa, linea del tempo, filtri, scheda, elenco per epoche, pagina sul metodo
- `src/lib/`: schema e caricamento dei contenuti, scala temporale, filtri
- `strumenti/controlli/`: controlli completi, anche nel browser (`bash strumenti/controlli/tutto.sh`)

Coste: Natural Earth (pubblico dominio), tramite `world-atlas`.
