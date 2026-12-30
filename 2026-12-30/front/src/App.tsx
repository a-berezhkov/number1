import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Example from './Example'

function App() {
  const [count, setCount] = useState<number>(0)

  const [o, setO] = useState<{name: string, age: number}>({name: "Andrei", age: 18})

  return (
    <>
      <Example value={1} count={count} setCount={setCount} o={o}/>
    </>
  )
}

export default App
