import { useState } from "react"

export default function Card({ usuario, onCardClick }) {
  const [extendido, setExtendido] = useState(false)

  return (
    <div
      className={`p-4 bg-white shadow-md rounded cursor-pointer transition-all duration-300 hover:scale-105 ${extendido ? "scale-105 py-8 bg-blue-50" : ""}`}
      onClick={() => {
        setExtendido(!extendido)
        if (onCardClick) {
          onCardClick(usuario)
        }
      }}
    >
      <img
        src={usuario.foto}
        alt={usuario.nombre}
        className="w-16 h-16 rounded-full mx-auto hover:scale-150 transition-transform duration-300"
        style={{ cursor: "zoom-in" }}
      />
      <h3 className="text-center font-bold mt-2">{usuario.nombre}</h3>
      <p className="text-center text-xs text-gray-600">{usuario.perfil}</p>
      <p className="text-center text-xs text-gray-600">{usuario.intereses}</p>
      <p className="text-center text-xs text-blue-600 mt-1">{usuario.email}</p>
      {extendido && (
        <div className="mt-4 text-center text-sm text-gray-700">
          <span>Información extendida del usuario...</span>
        </div>
      )}
    </div>
  )
}