# Passaggio di consegne

Aggiornato il 27 dicembre 2026. Ramo di lavoro: `claude/wizardly-shannon-310fp4`. Tutto è salvato su quel ramo.

## Obiettivo

Storia Superpartis è una PWA in italiano sulla storia umana. Ogni scheda sintetizza le fonti di tutte le parti, non solo dei vincitori, perché si capiscano i motivi di ogni attore. Si esplora per periodo, area e tema.

Principi voluti dall'utente:

- Nessuna parzialità di appartenenza o di interesse. Si spiegano le ragioni di tutti, ma le responsabilità non sono pari per forza.
- Gli eventi partono dagli antefatti e sono collegati tra loro, mai dal giorno scelto dalla narrazione dei vincitori.
- Conquista e violenza sui più deboli non sono mai presentate come giustificate. Vittoria e religione non danno diritto sulla terra altrui. Le vittime dei più forti non servono a «bilanciare i pesi».
- Ogni scheda dice chi si avvantaggia, chi subisce i danni peggiori, chi prevale, e chiude con una lettura che tiene conto di tutti.
- Fonti imparziali, indipendenti o incrociate. Ciò che è provato resta distinto da ciò che è stimato o ipotizzato.
- Anche i crimini poco noti e tutti i principali eventi di ogni periodo.
- **Non proporre sistemi di revisione da parte di storici:** l'utente li ha esclusi.
- Rispondere sempre in italiano, in modo chiaro e breve.

## Stato

- 275 schede in `contenuti/eventi/`, tutte valide. L'elenco per epoca è in `contenuti/programma.yaml`.
- Il controllo delle frasi attribuite è completo per le 270 schede precedenti. Ogni frase è `citazione`, `attribuita` o `sintesi`.
- Ultime cinque schede: `guerra-iran-2026`, `cuba-2026`, `dopoguerra-italiano`, `stragi-italia`, `caso-moro`.
- L'anteprima è un artifact privato, «Storia Superpartis», aggiornato alle 275 schede. Il link non è qui perché il repository è pubblico.

## Prossimi passi

L'utente ha approvato entrambi, in quest'ordine: «Sì, procedi con il controllo e poi con la scheda».

### 1. Controllo delle cinque schede recenti

Verificare in rete i fatti e le fonti scritti a memoria, correggere, poi riferire che cosa è cambiato. Da controllare almeno:

- `stragi-italia`: Italicus (12 morti, nessun condannato); piano De Lorenzo; tre anni di carcere di Valpreda; condanne per l'omicidio Calabresi; parti civili di Brescia condannate alle spese nel 2012; frase di Napolitano su Pinelli nel 2009; caduta del governo Forlani e scioglimento della P2; origine di Gladio; esplosivo messo su un treno per depistare; articolo del Corriere e parole esatte di Pasolini; definizione di Gladio data da Andreotti.
- `caso-moro`: richieste delle famiglie degli agenti; dimissioni e parole di Cossiga; fine dell'accordo DC-PCI nel gennaio 1979; ruolo di Dalla Chiesa; revisione Triaca (2013 o 2014, le fonti divergono); accuse del 7 aprile; D'Antona e Biagi; citazione della lettera di Moro (le trascrizioni variano).
- `dopoguerra-italiano`: titolo e anno del saggio di Focardi e Klinkhammer e del volume sull'epurazione; Azzariti; condanna di Borghese; riforma agraria; frase della relazione all'amnistia (senza link) e quella di De Gasperi; accordo effettivo di Stalin sui 600.000 dollari.
- `cuba-2026`: dati ONEI sugli investimenti in alberghi; Pérez; documento Mallory.
- `guerra-iran-2026`: antefatti attribuiti ad Abrahamian e Crisis Group.
- Le due schede del 2026 hanno `aggiornataAl`: se si aggiornano i fatti, aggiornare la data.
- Opere citate ma non consultate: Ginsborg, Satta, Clementi, Tobagi, Zavoli, Pavone. Trovare un riscontro o sostituirle con fonti realmente viste.

### 2. Nuova scheda

Mafia, stragi del 1992-1993 e Tangentopoli, con la fine dei vecchi partiti. Partire dagli antefatti (per esempio Portella, il maxiprocesso) e collegarla a `dopoguerra-italiano`, `stragi-italia` e `caso-moro`. Tenere separati sentenze definitive, ricostruzioni e ipotesi, in particolare sulla presunta trattativa Stato-mafia: verificare gli esiti dei processi. Valutare se servano due schede distinte.

Poi aggiornare il numero 275 in `src/lib/lib.test.ts` (tre punti) e in `README.md`, aggiungere l'id al programma e i collegamenti di ritorno.

## Che cosa ha funzionato

- Molte ricerche in parallelo, poi la scrittura. Le ricerche danno riassunti, non pagine: dichiararlo sempre all'utente.
- Copiare una scheda recente come modello. Regole in `src/lib/schema.ts`: ogni fonte va citata almeno una volta, ogni citazione vuole un link, le sintesi non lo ammettono.
- Dichiarare nel testo i disaccordi tra fonti, invece di sceglierne una in silenzio.
- `bash strumenti/controlli/tutto.sh`: tutti i controlli in circa 40 secondi. Prima, `npm install`. Atteso: 15 test passati, tutte le schede raggiungibili dalla mappa, `incomplete []`.
- `node strumenti/controlli/foto.cjs <id>`, dopo una build: schermate `k1.png` e `k2.png` di una scheda, in `$USCITA`.
- Aggiornare l'anteprima: dopo la build togliere da `dist/index.html` il link al manifest e lo script `vite-plugin-pwa`, poi inviare `index.html` e il nuovo file JS (e CSS se rinominato), rimuovendo quelli vecchi. Dire «aggiornata», non «pubblicata».

## Che cosa non ha funzionato

- Link scritti a memoria: alcuni erano sbagliati. Usare solo quelli restituiti da una ricerca.
- Troppe pagine del browser insieme: scadono i tempi. Le prove sono già divise in due gruppi.
- Leggere l'elenco della mappa subito dopo il clic: dava falsi errori. La prova ora aspetta che l'elenco sia aggiornato.
- Attese senza limite nei controlli: ora tutte ne hanno uno.
- Partire dal 7 ottobre per Gaza: l'utente lo ha giudicato parziale. Vale per ogni evento.

## Regole di testo

Apostrofo ’ in tutti i testi delle schede, virgolette «», niente trattini lunghi. Frasi brevi, parole comuni.
