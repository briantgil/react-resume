import { useState } from 'react'
import heroImg from '../assets/hero.png'
import reactLogo from '../assets/react.svg'
import viteLogo from '../assets/vite.svg'
import '../App.css'

function Headshot() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <img src="https://picsum.photos/200/300" alt="test image"></img>
      </div>
    </>
  )
}

export default Headshot
