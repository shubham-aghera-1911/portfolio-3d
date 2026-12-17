import { MotionConfig } from 'motion/react'
import Background from './components/Background'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Loader from './components/Loader'
import BackToTop from './components/BackToTop'
import NotFound from './components/NotFound'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Journey from './sections/Journey'
import Stats from './sections/Stats'
import Terminal from './sections/Terminal'
import GitHub from './sections/GitHub'
import Contact from './sections/Contact'
export default function App() {
  const home = location.pathname === '/'
  return (
    <MotionConfig reducedMotion="user">
      <Background />
      {home ? (<>
        <div className="progress" aria-hidden /><Loader /><Cursor /><Nav /><BackToTop />
        <main><Hero /><About /><Skills /><Projects /><Journey /><Stats /><Terminal /><GitHub /><Contact /></main>
      </>) : <NotFound />}
    </MotionConfig>)
}
