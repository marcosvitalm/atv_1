import { useState } from "react"

export function App() {
  const [numero1, Setnumero1] = useState(0)
  const [numero2, Setnumero2] = useState(0)
  const [resultado, SetResultado] = useState(0)
  const [jaSomei, setJaSomei] = useState(false)

  function somar () {
    e.preventDefault()
    setResultado(numero1 + numero2)

    if(jaSomei === false) {
      setJaSomei(true)
    }
  }

  return (
    <div>
      <h1>calculadora da soma</h1>
      <form action="">
        <input type="number" placeholder="numero 1" onChange={(e) =>setNumero1(e.target.valueAsNumber)}/>
        <input type="number" placeholder="numero 2" onChange={(e) =>setNumero1(e.target.valueAsNumber)}/>
        <button onClick={somar}>Somar</button>
      </form>

      <p>resultado: {resultado}</p>
    </div>
  )
}