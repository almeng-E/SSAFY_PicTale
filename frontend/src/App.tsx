import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import About from './pages/About'
import Focus from './pages/Focus'
import Center from './pages/Center'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/focus" element={<Focus />} />
        <Route path="/center" element={<Center />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

