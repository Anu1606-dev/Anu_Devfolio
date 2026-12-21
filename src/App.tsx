import { BrowserRouter, Routes, Route } from 'react-router'
import MainLayout from './components/layout/MainLayout'

import Home from './pages/Home'
import Projects from './pages/Projects'
import Journey from './pages/Journey'
import Skills from './pages/Skills'
import CloudAI from './pages/CloudAI'
import Contact from './pages/Contact'

import Nexora from './pages/project-details/Nexora'
import CodeAtlas from './pages/project-details/CodeAtlas'
import DevTinder from './pages/project-details/DevTinder'
import SnapSpend from './pages/project-details/SnapSpend'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/nexora" element={<Nexora />} />
          <Route path="/projects/codeatlas" element={<CodeAtlas />} />
          <Route path="/projects/devtinder" element={<DevTinder />} />
          <Route path="/projects/snapspend" element={<SnapSpend />} />
          <Route path="/journey" element={<Journey />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/cloud-ai" element={<CloudAI />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
