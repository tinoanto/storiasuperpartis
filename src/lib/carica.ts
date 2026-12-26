import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parse } from 'yaml'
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
    for (const c of e.collegati)
      if (!ids.has(c.id) || c.id === e.id) throw new Error(`${e.id}: collegamento non valido "${c.id}"`)
  return eventi.sort((a, b) => a.inizio - b.inizio)
}
