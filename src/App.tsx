import { useEffect, useState } from 'react'
import initWasm, { add } from './wasm/add/rust_add'
import './App.css'

function App() {
  const [a, setA] = useState(1)
  const [b, setB] = useState(2)
  const [wasmReady, setWasmReady] = useState(false)

  useEffect(() => {
    let isMounted = true

    initWasm().then(() => {
      if (isMounted) {
        setWasmReady(true)
      }
    })

    return () => {
      isMounted = false
    }
  }, [])

  const result = wasmReady ? add(a, b) : null

  return (
    <main className="calculator-shell">
      <section className="calculator">
        <p className="eyebrow">Rust + WASM + React</p>
        <h1>A + B Calculator</h1>
        <p className="intro">
          The addition function is written in Rust, compiled to WebAssembly, and
          called from React.
        </p>

        <div className="inputs" aria-label="Calculator inputs">
          <label>
            <span>A</span>
            <input
              type="number"
              value={a}
              onChange={(event) => setA(event.currentTarget.valueAsNumber || 0)}
            />
          </label>
          <span className="operator">+</span>
          <label>
            <span>B</span>
            <input
              type="number"
              value={b}
              onChange={(event) => setB(event.currentTarget.valueAsNumber || 0)}
            />
          </label>
        </div>

        <output className="result" aria-live="polite">
          <span>Result</span>
          <strong>{result ?? 'Loading'}</strong>
        </output>
      </section>
    </main>
  )
}

export default App
