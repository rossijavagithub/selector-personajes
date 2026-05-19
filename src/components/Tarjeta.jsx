function Tarjeta({ personaje }) {
  if (personaje === null) {
    return (
      <div className="tarjeta">
        <p className="mensaje">Selecciona un personaje</p>
      </div>
    )
  }

  return (
    <div className="tarjeta">
      <div className="emoji">{personaje.emoji}</div>

      <h2>{personaje.nombre}</h2>

      <p><strong>Arma:</strong> {personaje.arma}</p>
      <p><strong>Ataque más fuerte:</strong> {personaje.ataque}</p>
      <p><strong>Energía:</strong> {personaje.energia}</p>

      <div className="barra">
        <div 
          className="energia" 
          style={{ width: personaje.energia + "%" }}
        ></div>
      </div>
    </div>
  )
}

export default Tarjeta