declare module 'virtual:eventi' {
  const eventi: import('./lib/schema').Evento[]
  export default eventi
}
declare module 'virtual:programma' {
  const programma: import('./lib/carica').Programma
  export default programma
}
