import { useCallback, useEffect, useState } from 'react'
import axios from 'axios'
import Card from './componentes/card'
import SearchInput from './componentes/searchinput'

export default function App() {
  const [usuarios, setUsuarios] = useState([])
  const [filtrados, setFiltrados] = useState([])
  const [cargando, setCargando] = useState(false)
  const [tarjetaModal, setTarjetaModal] = useState(null) // Cambiado

  const obtenerUsuarios = async () => {
    try {
      const response = await axios.get('http://localhost:4000/usuarios')
      setUsuarios(response.data)
      setFiltrados(response.data)
    } catch (error) {
      console.error('Error al obtener usuarios:', error)
    }
  }

  useEffect(() => {
    obtenerUsuarios()
  }, [])

  const filtrarUsuarios = useCallback((query) => {
    setCargando(true)
    setTimeout(() => {
      const q = query.trim().toLowerCase()
      const resultados = usuarios.filter(usuario =>
        [usuario.nombre, usuario.perfil, usuario.intereses, usuario.email].some((campo) =>
          String(campo).toLowerCase().includes(q)
        )
      )
      setFiltrados(resultados)
      setCargando(false)
    }, 500) // Simula tiempo de búsqueda
  }, [usuarios])

  return (
    <div className='min-h-screen bg-gray-100 p-4'>
      <h1 className='text-3xl font-bold text-center mb-4'>
        BUSCADOR DE USUARIOS
      </h1>
      <SearchInput onSearch={filtrarUsuarios} cargando={cargando} />
      {cargando && (
        <div className="flex justify-center my-6">
          <span className="animate-spin inline-block w-8 h-8 border-4 border-blue-400 border-t-transparent rounded-full"></span>
        </div>
      )}
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4'>
        {filtrados.map(usuario => (
          <Card key={usuario.id} usuario={usuario} onCardClick={setTarjetaModal} />
        ))}
      </div>
      {tarjetaModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={() => setTarjetaModal(null)}
        >
          <div
            className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full relative"
            onClick={e => e.stopPropagation()}
          >
            <img
              src={tarjetaModal.foto}
              alt={tarjetaModal.nombre}
              className="w-32 h-32 rounded-full mx-auto mb-4"
            />
            <h3 className="text-center font-bold text-2xl mb-2">{tarjetaModal.nombre}</h3>
            <p className="text-center text-gray-600 mb-1">{tarjetaModal.perfil}</p>
            <p className="text-center text-gray-600 mb-1">{tarjetaModal.intereses}</p>
            <p className="text-center text-blue-600 mb-2">{tarjetaModal.email}</p>
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 text-xl"
              onClick={() => setTarjetaModal(null)}
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </div>
  )
}