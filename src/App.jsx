import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Body from './components/Body.jsx'
import Headshot from './components/Headshot.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Headshot></Headshot>
      <Navbar></Navbar>
      <Body></Body>
      <Footer></Footer>
    </>
  )
}

export default App
