import { z } from 'zod'

/** Regole che ogni scheda deve rispettare: una scheda non valida blocca build e test. */

export const AREE = [
  'europa', 'vicino-oriente-nord-africa', 'africa-subsahariana', 'asia-centrale',
  'asia-meridionale', 'asia-orientale', 'asia-sudorientale', 'nord-america',
  'mesoamerica-caraibi', 'sud-america', 'oceania',
] as const
export const TEMI = [
  'guerre', 'migrazioni', 'religioni', 'scienza', 'economia', 'epidemie', 'colonialismo', 'diritti',
] as const
export const CERTEZZE = ['alto', 'medio', 'basso', 'conteso'] as const
export const RUOLI = [
  'vincitore', 'sconfitto', 'vittima', 'responsabile', 'terzo', 'osservatore', 'protagonista',
] as const

const testo = z.string().trim().min(1)
const affermazione = z.strictObject({ testo, fonti: z.array(testo).min(1) })

export const schemaEvento = z
  .strictObject({
    id: z.string().regex(/^[a-z0-9-]+$/),
    titolo: testo,
    /** Anni interi; negativi = a.C. L'anno 0 non esiste. */
    inizio: z.int().refine((n) => n !== 0),
    fine: z.int().refine((n) => n !== 0),
    dataTesto: testo,
    /** Solo per eventi in corso: data dell'ultimo aggiornamento della scheda. */
    aggiornataAl: testo.optional(),
    periodoLocale: testo,
    luoghi: z
      .array(z.strictObject({ nome: testo, lat: z.number().min(-90).max(90), lon: z.number().min(-180).max(180) }))
      .min(1),
    aree: z.array(z.enum(AREE)).min(1),
    temi: z.array(z.enum(TEMI)).min(1),
    inBreve: testo,
    /** Che cosa viene prima, quando l'evento nasce da una storia lunga. Mostrati in testa alla scheda. */
    antefatti: z
      .array(z.strictObject({ quando: testo, testo, fonti: z.array(testo).min(1), evento: testo.optional() }))
      .min(1)
      .optional(),
    fatti: z.array(affermazione).min(2),
    /** Chi era più forte, come giustificò ciò che fece e che cosa mostrano le prove. Stesse domande per ogni evento. */
    potere: z.strictObject({ rapporto: testo, giustificazione: testo, riscontro: testo, fonti: z.array(testo).min(1) }),
    /** Chi ne trasse vantaggio, chi subì i danni peggiori, chi prevalse: allora e nel tempo. */
    bilancio: z.strictObject({ vantaggio: testo, danno: testo, prevale: testo, fonti: z.array(testo).min(1) }),
    prospettive: z
      .array(
        z.strictObject({
          parte: testo,
          ruolo: z.enum(RUOLI),
          sintesi: testo,
          /** citazione: parole documentate; attribuita: tramandate o discusse; sintesi: scritta da noi. */
          frase: z.enum(['citazione', 'attribuita', 'sintesi']),
          /** Pagina che riporta le parole. Obbligatoria per le citazioni, assente nelle sintesi. */
          verificaFrase: z.url().optional(),
          /** Che cosa raccontano le fonti su questa parte. */
          racconto: testo,
          /** diretta: la parte ha lasciato testimonianze proprie; altrui: la conosciamo tramite altri. */
          voce: z.enum(['diretta', 'altrui']),
          /** Perché agì così. Obbligatori per chi prese parte all'evento. */
          motivi: z.strictObject({ obiettivi: testo, timori: testo, convinzioni: testo }).optional(),
          /** Solo per gli osservatori, al posto dei motivi. */
          interessi: testo.optional(),
          /** Perché le fonti di questa parte raccontano l'evento in questo modo. */
          lente: testo.optional(),
          fonti: z.array(testo).min(1),
        }),
      )
      .min(2),
    /** Come i motivi delle parti si incontrarono o si scontrarono. */
    intreccio: testo,
    vociMancanti: testo,
    valutazione: z.strictObject({
      consenso: z.array(affermazione).min(1),
      contesi: z.array(affermazione).min(1),
      miti: z.array(z.strictObject({ mito: testo, realta: testo, fonti: z.array(testo).min(1) })),
    }),
    certezza: z.strictObject({ livello: z.enum(CERTEZZE), motivazione: testo }),
    conseguenze: z.strictObject({ breve: z.array(affermazione).min(1), lungo: z.array(affermazione).min(1) }),
    /** Chiusura della scheda: tiene conto di ogni parte, senza fingere che le responsabilità siano pari. */
    lettura: z.strictObject({ testo: z.array(testo).min(1), fonti: z.array(testo).min(2) }),
    collegati: z.array(z.strictObject({ id: testo, nota: testo })),
    fonti: z
      .array(
        z.strictObject({
          id: testo,
          tipo: z.enum(['primaria', 'secondaria']),
          citazione: testo,
          nota: testo.optional(),
        }),
      )
      .min(3),
  })
  .superRefine((e, ctx) => {
    const errore = (message: string) => ctx.addIssue({ code: 'custom', message: `${e.id}: ${message}` })
    if (e.fine < e.inizio) errore('la fine precede l’inizio')
    for (const p of e.prospettive)
      if (p.ruolo === 'osservatore' ? !p.interessi || p.motivi : !p.motivi || p.interessi)
        errore(`"${p.parte}": gli osservatori hanno interessi, tutti gli altri motivi`)
    for (const p of e.prospettive)
      if (p.verificaFrase ? p.frase === 'sintesi' : p.frase === 'citazione') errore(`"${p.parte}": una citazione ha un link di riscontro, una sintesi no`)
    const ids = e.fonti.map((f) => f.id)
    if (new Set(ids).size !== ids.length) errore('id di fonte duplicato')
    for (const tipo of ['primaria', 'secondaria'])
      if (!e.fonti.some((f) => f.tipo === tipo)) errore(`manca una fonte ${tipo}`)
    const citate = new Set([
      ...(e.antefatti ?? []), ...e.fatti, e.potere, e.bilancio, ...e.prospettive, e.lettura, ...e.valutazione.consenso, ...e.valutazione.contesi,
      ...e.valutazione.miti, ...e.conseguenze.breve, ...e.conseguenze.lungo,
    ].flatMap((a) => a.fonti))
    for (const id of citate) if (!ids.includes(id)) errore(`fonte inesistente "${id}"`)
    for (const id of ids) if (!citate.has(id)) errore(`fonte mai citata "${id}"`)
  })

export type Evento = z.infer<typeof schemaEvento>
export type Affermazione = z.infer<typeof affermazione>
export type Area = (typeof AREE)[number]
export type Tema = (typeof TEMI)[number]
export type Certezza = (typeof CERTEZZE)[number]
export type Ruolo = (typeof RUOLI)[number]
