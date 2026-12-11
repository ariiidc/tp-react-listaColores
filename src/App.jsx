import { useState } from 'react'
import InputColores from './Components/InputColores'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h1 className='text-center text-body'>Bienvenido</h1>
     <h2 className='text-center text-body'>ingresa tus colores</h2>
     <InputColores></InputColores>
    </>
  )
}

export default App
