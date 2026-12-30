import { lazy, Suspense, type ReactNode } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'

import MainLayout from './components/layout/MainLayout'
import PageLoader from './components/ui/PageLoader'

const Home = lazy(() => import('./pages/Home'))
const Projects = lazy(() => import('./pages/Projects'))
const Journey = lazy(() => import('./pages/Journey'))
const Skills = lazy(() => import('./pages/Skills'))
const CloudAI = lazy(() => import('./pages/CloudAI'))
const Contact = lazy(() => import('./pages/Contact'))

const Nexora = lazy(() => import('./pages/project-details/Nexora'))
const CodeAtlas = lazy(() => import('./pages/project-details/CodeAtlas'))
const DevTinder = lazy(() => import('./pages/project-details/DevTinder'))
const SnapSpend = lazy(() => import('./pages/project-details/SnapSpend'))

const NotFound = lazy(() => import('./pages/NotFound'))

function withLoader(element: ReactNode) {
  return (
    <Suspense fallback={<PageLoader />}>
      {element}
    </Suspense>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={withLoader(<Home />)} />
          <Route path="/projects" element={withLoader(<Projects />)} />

          <Route
            path="/projects/nexora"
            element={withLoader(<Nexora />)}
          />
          <Route
            path="/projects/codeatlas"
            element={withLoader(<CodeAtlas />)}
          />
          <Route
            path="/projects/devtinder"
            element={withLoader(<DevTinder />)}
          />
          <Route
            path="/projects/snapspend"
            element={withLoader(<SnapSpend />)}
          />

          <Route path="/journey" element={withLoader(<Journey />)} />
          <Route path="/skills" element={withLoader(<Skills />)} />
          <Route path="/cloud-ai" element={withLoader(<CloudAI />)} />
          <Route path="/contact" element={withLoader(<Contact />)} />

          <Route path="*" element={withLoader(<NotFound />)} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
