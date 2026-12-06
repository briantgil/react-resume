import { useState } from 'react'
import heroImg from '../assets/hero.png'
import reactLogo from '../assets/react.svg'
import viteLogo from '../assets/vite.svg'
import '../App.css'

function Navbar() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="./">Home</a> | <a href="./">About</a>
      </div>
    </>
  )
}

export default Navbar
