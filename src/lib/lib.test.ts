import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { caricaEventi, caricaProgramma } from './carica.ts'
import { copertura, EPOCHE } from './copertura'
import { filtra, SENZA_FILTRI } from './filtri'
import { schemaEvento } from './schema.ts'
import { formattaAnno, posizione, sposta, tacche, TUTTO, zoom } from './tempo'
import { raggruppa } from './gruppi'

const eventi = caricaEventi(resolve(import.meta.dirname, '../../contenuti/eventi'))
const copia = () => structuredClone(eventi[0])

describe('contenuti', () => {
  it('ha 253 schede valide in tutti i continenti abitati', () => {
    expect(eventi).toHaveLength(253)
    const aree = new Set(eventi.flatMap((e) => e.aree))
    for (const a of ['europa', 'africa-subsahariana', 'asia-orientale', 'nord-america', 'sud-america', 'oceania'] as const)
      expect(aree.has(a), a).toBe(true)
  })
  it('lega gli eventi palestinesi in una sola storia', () => {
    const gaza = eventi.find((e) => e.id === 'gaza')!
    expect(gaza.antefatti?.flatMap((a) => a.evento ?? [])).toEqual(['mandato-palestina', 'palestina-1948', 'occupazione-1967'])
  })
  it('fa cominciare dagli antefatti gli eventi con una storia lunga', () => {
    for (const id of ['shoah', 'armeni', 'ruanda', 'srebrenica', 'rohingya', 'cile-1973', 'cambogia', 'haiti', 'tenochtitlan', 'gaza', 'herero-nama', 'circassi', 'bengala-1943', 'indonesia-1965', 'timor-est'])
      expect(eventi.find((e) => e.id === id)!.antefatti?.length, id).toBeGreaterThanOrEqual(3)
  })
  it('rifiuta schede che violano le regole editoriali', () => {
    const casi = [
      { ...copia(), prospettive: copia().prospettive.slice(0, 1) },
      { ...copia(), fonti: copia().fonti.filter((f) => f.tipo === 'secondaria') },
      { ...copia(), fatti: [{ testo: 'x', fonti: ['inesistente'] }, copia().fatti[0]] },
      { ...copia(), fatti: [{ testo: 'x', fonti: [] }, copia().fatti[0]] },
      { ...copia(), prospettive: copia().prospettive.map((p) => ({ ...p, motivi: undefined })) },
      { ...copia(), bilancio: undefined },
      { ...copia(), inizio: 0 },
    ]
    for (const c of casi) expect(schemaEvento.safeParse(c).success).toBe(false)
    expect(schemaEvento.safeParse(copia()).success).toBe(true)
  })
})

describe('programma', () => {
  const cartella = resolve(import.meta.dirname, '../../contenuti')
  const programma = caricaProgramma(`${cartella}/programma.yaml`, eventi)
  it('contiene ogni scheda una sola volta, nell’epoca giusta', () => {
    expect(programma.flatMap((p) => p.eventi).filter((v) => typeof v === 'string').sort()).toEqual(eventi.map((e) => e.id).sort())
    expect(programma.map((p) => p.epoca)).toEqual(EPOCHE.map((p) => p.nome))
    programma.forEach((p, i) => {
      for (const v of p.eventi) {
        if (typeof v !== 'string') continue
        const e = eventi.find((x) => x.id === v)!
        expect(e.inizio <= EPOCHE[i].a && e.fine >= EPOCHE[i].da, v).toBe(true)
      }
    })
  })
  it('rifiuta schede dimenticate', () => {
    expect(() => caricaProgramma(`${cartella}/programma.yaml`, [...eventi, { ...copia(), id: 'nuova' }])).toThrow('nuova')
    expect(() => caricaProgramma(`${cartella}/programma.yaml`, eventi.slice(1))).toThrow(eventi[0].id)
  })
})

describe('copertura', () => {
  it('conta le caselle area per epoca senza doppioni sui confini', () => {
    const c = copertura(eventi)
    expect(c.totali).toBe(66)
    expect(c.piene).toBe(c.griglia.flatMap((r) => r.conteggi).filter((n) => n > 0).length)
    const una = copertura([{ ...copia(), aree: ['oceania'], inizio: 1500, fine: 1500, temi: ['guerre'] }])
    expect([una.piene, una.guerre]).toEqual([1, 1])
    expect(copertura([]).piene).toBe(0)
  })
})

describe('tempo', () => {
  it('posiziona gli estremi e conserva l’ordine', () => {
    expect(posizione(TUTTO.da, TUTTO)).toBeCloseTo(0)
    expect(posizione(TUTTO.a, TUTTO)).toBeCloseTo(1)
    const x = eventi.map((e) => posizione(e.inizio, TUTTO))
    expect(x).toEqual([...x].sort((a, b) => a - b))
  })
  it('zoom e spostamento restano nei limiti', () => {
    expect(zoom(TUTTO, 2)).toEqual(TUTTO)
    expect(sposta(TUTTO, -1)).toEqual(TUTTO)
    let i = TUTTO
    for (let n = 0; n < 30; n++) i = zoom(i, 0.5)
    expect(i.da).toBeLessThan(i.a)
    for (let n = 0; n < 1000; n++) i = sposta(i, 0.5)
    expect(i.a).toBe(TUTTO.a)
  })
  it('formatta gli anni', () => {
    expect([-65000, -1274, 0, 1521].map(formattaAnno)).toEqual(['65.000 a.C.', '1274 a.C.', '1', '1521'])
  })
  it('non sovrappone le tacche', () => {
    for (const i of [TUTTO, { da: 1800, a: 2000 }, { da: -3000, a: 500 }]) {
      const x = tacche(i, 800).map((y) => posizione(y, i) * 800)
      expect(x.length).toBeGreaterThan(3)
      x.slice(1).forEach((v, n) => expect(v - x[n]).toBeGreaterThanOrEqual(74))
    }
  })
})

describe('filtri', () => {
  const ids = (f: object) => filtra(eventi, { ...SENZA_FILTRI, ...f }).map((e) => e.id)
  it('combina i gruppi', () => {
    expect(ids({})).toHaveLength(253)
    const attesi = (ok: (e: (typeof eventi)[number]) => boolean) => eventi.filter(ok).map((e) => e.id).sort()
    const africa = ids({ aree: ['africa-subsahariana'] })
    expect(africa.slice(0, 5)).toEqual(['strumenti-pietra', 'fuoco', 'homo-sapiens', 'prime-immagini', 'uscita-africa'])
    expect([...africa].sort()).toEqual(attesi((e) => e.aree.includes('africa-subsahariana')))
    expect(ids({ aree: ['europa'], temi: ['epidemie'] }).slice(0, 3)).toEqual(['steppe', 'peste-giustiniano', 'peste-nera'])
    const misto = ids({ aree: ['asia-orientale', 'sud-america'], temi: ['guerre'] })
    expect(misto.slice(0, 6)).toEqual(['zhou', 'qin', 'via-seta', 'tang-an-lushan', 'samurai', 'gengis-khan'])
    expect([...misto].sort()).toEqual(attesi((e) => e.temi.includes('guerre') && (e.aree.includes('asia-orientale') || e.aree.includes('sud-america'))))
  })
  it('restituisce gli eventi in ordine di inizio', () => {
    const inizi = filtra(eventi, SENZA_FILTRI).map((e) => e.inizio)
    expect(inizi).toEqual([...inizi].sort((a, b) => a - b))
  })
  it('include gli eventi che toccano il periodo', () => {
    expect(ids({ periodo: { da: 1350, a: 1500 } })).toEqual(['tratta-transahariana', 'angkor', 'stampa', 'cahokia', 'grande-zimbabwe', 'cento-anni', 'peste-nera', 'tamerlano', 'zheng-he', 'inca', 'costantinopoli-1453', 'granada-1492', 'taino', 'vasco-da-gama'])
  })
})

describe('gruppi sulla mappa', () => {
  it('riunisce i punti vicini e non perde nessuna voce', () => {
    const g = raggruppa<[number, number]>([[0, 0], [5, 0], [40, 0], [0, 0]], (p) => p, 10)
    expect(g.map((x) => x.voci.length)).toEqual([3, 1])
  })
})
