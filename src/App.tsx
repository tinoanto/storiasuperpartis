import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import eventi from 'virtual:eventi'
import { Esplora } from './components/Esplora'
import { Metodo } from './components/Metodo'
import { Scheda } from './components/Scheda'
import { SENZA_FILTRI } from './lib/filtri'

const ascolta = (f: () => void) => {
  addEventListener('hashchange', f)
  return () => removeEventListener('hashchange', f)
}

export function App() {
  const rotta = useSyncExternalStore(ascolta, () => location.hash.replace(/^#\/?/, ''))
  const [filtri, setFiltri] = useState(SENZA_FILTRI)
  const main = useRef<HTMLElement>(null)
  const scorrimento = useRef(0)
  const precedente = useRef(rotta)

  const evento = rotta.startsWith('evento/') ? eventi.find((e) => e.id === rotta.slice(7)) : undefined
  const vista = evento ? 'scheda' : rotta === 'metodo' ? 'metodo' : 'esplora'
  const titolo = evento?.titolo ?? (vista === 'metodo' ? 'Metodo' : null)

  // Alla mappa si torna nel punto lasciato; le altre pagine si aprono dall'inizio.
  useEffect(() => {
    if (vista !== 'esplora') return
    const salva = () => { scorrimento.current = scrollY }
    addEventListener('scroll', salva, { passive: true })
    return () => removeEventListener('scroll', salva)
  }, [vista])
  useEffect(() => {
    document.title = titolo ? `${titolo} · Storia Superpartis` : 'Storia Superpartis'
    if (precedente.current === rotta) return
    precedente.current = rotta
    scrollTo(0, vista === 'esplora' ? scorrimento.current : 0)
    main.current?.focus({ preventScroll: true })
  }, [rotta, titolo, vista])

  return (
    <>
      <header className="testata">
        <a className="marchio" href="#/">Storia <b>Superpartis</b></a>
        <nav aria-label="Principale">
          <a href="#/" aria-current={vista === 'esplora' ? 'page' : undefined}>Esplora</a>
          <a href="#/metodo" aria-current={vista === 'metodo' ? 'page' : undefined}>Metodo</a>
        </nav>
      </header>
      <main ref={main} tabIndex={-1}>
        {evento ? <Scheda key={evento.id} evento={evento} eventi={eventi} />
          : vista === 'metodo' ? <Metodo eventi={eventi} />
          : <Esplora eventi={eventi} filtri={filtri} setFiltri={setFiltri} />}
      </main>
    </>
  )
}
