import { useState } from "react"
import personajes from "./data/personajes"
import Tarjeta from "./components/Tarjeta"
import "./index.css"

function App() {
  const [personajeSeleccionado, setPersonajeSeleccionado] = useState(null)

  function seleccionarPersonaje(personaje) {
    setPersonajeSeleccionado(personaje)
  }

  return (
    <div className="app">
      <h1>Selector de personajes</h1>

      <div className="botones">
        {personajes.map((personaje, index) => {
          return (
            <button 
              key={index}
              onClick={() => seleccionarPersonaje(personaje)}
            >
              {personaje.emoji} {personaje.nombre}
            </button>
          )
        })}
      </div>

      <Tarjeta personaje={personajeSeleccionado} />
    </div>
  )
}

export default App