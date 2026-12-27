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

- 277 schede in `contenuti/eventi/`, tutte valide. L'elenco per epoca è in `contenuti/programma.yaml`.
- Il controllo delle frasi attribuite è completo. Ogni frase è `citazione`, `attribuita` o `sintesi`.
- Controllo in rete delle cinque schede `guerra-iran-2026`, `cuba-2026`, `dopoguerra-italiano`, `stragi-italia`, `caso-moro`: fatto il 27 dicembre 2026. Le opere mai consultate sono state sostituite, oppure una nota dichiara che sono lette attraverso riassunti.
- Due schede nuove: `mafia-stragi` (1992-1993) e `tangentopoli` (1992-1994), collegate tra loro e alle altre sull'Italia.
- L'anteprima è un artifact privato, «Storia Superpartis», aggiornato alle 277 schede. Il link non è qui perché il repository è pubblico.

## Prossimi passi

I due passi approvati dall'utente sono conclusi. Nessun altro lavoro è stato chiesto. Restano aperti:

- **Rilettura delle citazioni alla fonte (27 dicembre 2026):** l'utente ha consentito 37 siti nell'ambiente, poi per poche ore tutti i siti. Delle 36 frasi con link nelle sette schede (cinque recenti e due nuove), 33 sono state rilette sulla pagina e corrette dove serviva. Tre no, perché i siti rifiutano la lettura automatica: Netanyahu (Times of Israel), il delegato iraniano all'ONU (press.un.org), Lino Ruiz (US News). Nelle altre 270 schede ci sono 476 frasi con link: 392 pagine sono state lette e controllate, con 56 correzioni in 48 schede (soprattutto link morti o che non riportavano la frase). Le altre 84 non sono state lette: quasi tutti siti che bloccano i programmi automatici ma si aprono nel browser (per esempio livius.org, historytoday.com, worldhistory.org, npr.org, presidency.ucsb.edu, ctext.org), più alcuni server irraggiungibili da qui (digfir-published.macmillanusa.com, digitalarchive.wilsoncenter.org). Non aggirare quei blocchi.
- Da aggiornare quando ci sono novità: processo a quattro poliziotti per via D'Amelio, processo Zorzi e ricorso Toffaloni per Brescia, «pista nera» su Capaci, Iran, Cuba. Nelle due schede del 2026 aggiornare anche `aggiornataAl`.
- Fonti discordi, dichiarate nel testo: ergastoli del processo Moro in appello (22 o 23), detenuti usciti dal carcere duro nel 1993 (334 o 326), conteggi di Mani pulite, vittime delle Brigate rosse.

Quando si aggiungono schede: aggiornare il numero 277 in `src/lib/lib.test.ts` (tre punti), `README.md` e `index.html`, aggiungere l'id al programma e i collegamenti di ritorno.

## Che cosa ha funzionato

- Molte ricerche in parallelo, poi la scrittura. Le ricerche danno riassunti, non pagine: dichiararlo sempre all'utente.
- Copiare una scheda recente come modello. Regole in `src/lib/schema.ts`: ogni fonte va citata almeno una volta, ogni citazione vuole un link, le sintesi non lo ammettono.
- Dichiarare nel testo i disaccordi tra fonti, invece di sceglierne una in silenzio.
- `bash strumenti/controlli/tutto.sh`: tutti i controlli in circa 40 secondi. Prima, `npm install`. Atteso: 15 test passati, tutte le schede raggiungibili dalla mappa, `incomplete []`.
- `node strumenti/controlli/foto.cjs <id>`, dopo una build: schermate `k1.png` e `k2.png` di una scheda, in `$USCITA`.
- Aggiornare l'anteprima: dopo la build togliere da `dist/index.html` il link al manifest e lo script `vite-plugin-pwa`, poi inviare `index.html` e il nuovo file JS (e CSS se rinominato), rimuovendo quelli vecchi. Dire «aggiornata», non «pubblicata».

## Che cosa non ha funzionato

- Fidarsi di un aneddoto molto ripetuto: la vedova della scorta di Moro che minacciava di darsi fuoco era una notizia falsa.
- Le ricerche normali falliscono su frasi e dettagli precisi. Ripeterle in modalità estesa di solito basta.
- Link che col tempo cambiano: un sito con la lettera di Moro oggi è pubblicità di scommesse, un altro è sparito. Preferire Wikisource, archivi e testate stabili.
- Link scritti a memoria: alcuni erano sbagliati. Usare solo quelli restituiti da una ricerca.
- Troppe pagine del browser insieme: scadono i tempi. Le prove sono già divise in due gruppi.
- Leggere l'elenco della mappa subito dopo il clic: dava falsi errori. La prova ora aspetta che l'elenco sia aggiornato.
- Attese senza limite nei controlli: ora tutte ne hanno uno.
- Partire dal 7 ottobre per Gaza: l'utente lo ha giudicato parziale. Vale per ogni evento.

## Regole di testo

Apostrofo ’ in tutti i testi delle schede, virgolette «», niente trattini lunghi. Frasi brevi, parole comuni.
