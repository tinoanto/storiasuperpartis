export interface Gruppo<T> { centro: [number, number]; voci: T[] }

/** Riunisce le voci entro `distanza` dalla prima del gruppo: i centri restano sempre più lontani di così. */
export function raggruppa<T>(voci: T[], dove: (v: T) => [number, number], distanza: number): Gruppo<T>[] {
  const gruppi: Gruppo<T>[] = []
  for (const v of voci) {
    const [x, y] = dove(v)
    const g = gruppi.find(({ centro }) => Math.hypot(centro[0] - x, centro[1] - y) < distanza)
    if (g) g.voci.push(v)
    else gruppi.push({ centro: [x, y], voci: [v] })
  }
  return gruppi
}
