import { useState } from 'react'
import {Routes, Route} from 'react-router-dom'


import './App.css'
import Home from './pages/home.jsx'
import About from './pages/about.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Routes>
    
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
    
    </Routes>
        
    </>
  )
}

export default App
