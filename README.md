# Storia Superpartis

PWA in italiano che racconta gli eventi storici da tutte le parti coinvolte, con fonti, grado di certezza e voci mancanti.

**Stato:** prototipo con 12 eventi. Tutte le schede sono bozze AI non riviste da storici.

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

- almeno due prospettive, ciascuna con ruolo, interessi e fonti;
- ogni fatto e ogni giudizio cita almeno una fonte dell'elenco;
- almeno una fonte primaria e una secondaria, e nessuna fonte mai citata;
- `riscontrata: true` solo se l'esistenza dell'opera è stata controllata;
- `stato: revisionata` richiede il nome in `revisore`;
- anni a.C. negativi (`-1274`), l'anno 0 non esiste.

## Struttura

- `src/components/`: mappa, linea del tempo, filtri, scheda, pagina sul metodo
- `src/lib/`: schema e caricamento dei contenuti, scala temporale, filtri

Coste: Natural Earth (pubblico dominio), tramite `world-atlas`.
