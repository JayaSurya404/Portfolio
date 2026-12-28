import { useEffect, useState, useRef } from 'react'
import { MotionConfig, useReducedMotion } from 'motion/react'
import { projects, type Project } from './data'
import { Header, Hero } from './components/Hero'
import Projects, { ProjectDialog } from './components/Projects'
import { Journey } from './components/Journey'
import { About, Contact } from './components/About'
import { CommandMenu } from './components/Search'

export default function App() {
  const reduced = useReducedMotion()
  const [still, pause] = useState(false)
  const [search, show] = useState(false)
  const [item, select] = useState<Project | null>(null)
  const pool = useRef<readonly Project[]>(projects)
  const choose = (p: Project, list: readonly Project[] = projects) => {
    pool.current = list
    select(p)
  }
  useEffect(() => {
    pause(!!reduced)
  }, [reduced])
  useEffect(() => {
    function handle(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && !item) {
        e.preventDefault()
        show((v) => !v)
      }
    }
    document.addEventListener('keydown', handle)
    return () => document.removeEventListener('keydown', handle)
  }, [item])
  useEffect(() => {
    const main = document.querySelector('main')!
    const sections = ['projects', 'approach', 'about'].map((id) => document.getElementById(id)!)
    const colors = ['#eee6fc', '#daf1e7', '#ffead7']
    const update = () => {
      const active = sections.reduce(
        (n, section, i) =>
          section.getBoundingClientRect().top <= window.innerHeight * 0.53 ? i : n,
        0,
      )
      main.style.backgroundColor = still ? '#fffef0' : colors[active]
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [still])
  return (
    <MotionConfig reducedMotion={still ? 'always' : 'user'}>
      <div className={still ? 'paused' : ''}>
        <a className="skip" href="#projects">
          Skip to projects
        </a>
        <Header search={() => show(true)} />
        <main>
          <Hero still={still} pause={() => pause(!still)} />
          <Projects choose={choose} />
          <Journey still={still} />
          <About />
        </main>
        <Contact still={still} />
      </div>
      {search && <CommandMenu show={search} close={() => show(false)} open={choose} />}
      <ProjectDialog item={item} choose={select} pool={pool.current} />
    </MotionConfig>
  )
}
