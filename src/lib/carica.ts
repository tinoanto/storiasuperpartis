import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parse } from 'yaml'
import { z } from 'zod'
import { schemaEvento, type Evento } from './schema.ts'

/** Legge e valida tutte le schede. Lancia un errore se una sola non rispetta le regole. */
export function caricaEventi(cartella: string): Evento[] {
  const eventi = readdirSync(cartella)
    .filter((f) => f.endsWith('.yaml'))
    .map((file) => {
      const esito = schemaEvento.safeParse(parse(readFileSync(join(cartella, file), 'utf8')))
      if (!esito.success)
        throw new Error(`${file}\n${esito.error.issues.map((i) => `  ${i.path.join('.')} ${i.message}`).join('\n')}`)
      if (`${esito.data.id}.yaml` !== file) throw new Error(`${file}: il nome del file deve coincidere con l'id`)
      return esito.data
    })
  const ids = new Set(eventi.map((e) => e.id))
  for (const e of eventi)
    for (const id of [...e.collegati.map((c) => c.id), ...(e.antefatti ?? []).flatMap((a) => a.evento ?? [])])
      if (!ids.has(id) || id === e.id) throw new Error(`${e.id}: collegamento non valido "${id}"`)
  return eventi.sort((a, b) => a.inizio - b.inizio)
}

const testo = z.string().trim().min(1)
const schemaProgramma = z.array(z.strictObject({
  epoca: testo,
  eventi: z.array(z.union([testo, z.strictObject({ quando: testo, titolo: testo })])).min(1),
}))
export type Programma = z.infer<typeof schemaProgramma>

/** Elenco dei principali eventi per epoca: un id per le schede scritte, quando e titolo per quelle da scrivere. */
export function caricaProgramma(file: string, eventi: Evento[]): Programma {
  const programma = schemaProgramma.parse(parse(readFileSync(file, 'utf8')))
  const scritte = programma.flatMap((p) => p.eventi).filter((v) => typeof v === 'string')
  const ids = eventi.map((e) => e.id)
  for (const id of ids) if (scritte.filter((s) => s === id).length !== 1) throw new Error(`programma: "${id}" deve comparire una sola volta`)
  for (const s of scritte) if (!ids.includes(s)) throw new Error(`programma: scheda inesistente "${s}"`)
  return programma
}
