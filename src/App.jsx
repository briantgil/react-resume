import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Main from './components/Main.jsx'
import About from './components/About.jsx'
import { Routes, Route } from 'react-router';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
      <Routes>
        <Route path="/" element={<Main />}/>
        <Route path="/about" element={<About />} />
      </Routes>      
    </>
  )
}

export default App
