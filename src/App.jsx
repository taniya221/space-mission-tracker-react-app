import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import AddMission from './compoents/AddMission'
import DeleteMission from './compoents/DeleteMission'
import SearchMission from './compoents/SearchMission'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ViewMissions from './compoents/ViewMissions'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<AddMission />} />
      <Route path="/search" element={<SearchMission />} />
      <Route path="/delete" element={<DeleteMission />} />
      <Route path="/view" element={<ViewMissions/>} />
    </Routes>
    
    </BrowserRouter>
    
    </>
  )
}

export default App
