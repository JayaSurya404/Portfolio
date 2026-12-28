import { useState, useRef, useEffect, type PointerEvent } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'motion/react'
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Download,
  Search,
  Menu,
  X,
  Pause,
  Play,
} from 'lucide-react'
import { asset, profile, sections, resume } from '@/data'

type Action = () => void
export function Header({ search }: { search: Action }) {
  const [section, setSection] = useState('home')
  const [mobile, setMobile] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const links = sections.map((s) => document.getElementById(s.toLowerCase())!)
    const update = () => {
      const atEnd =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 16
      const current = links.filter((e) => e.getBoundingClientRect().top <= 108).pop()
      setSection(atEnd ? 'contact' : (current?.id ?? 'home'))
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobile) {
        setMobile(false)
        menuButton.current?.focus()
      }
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    window.addEventListener('keydown', escape)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('keydown', escape)
    }
  }, [mobile])
  return (
    <header
      className={
        'topbar ' +
        (['home', 'contact'].includes(section) ? 'night' : 'day') +
        (mobile ? ' menu-open' : '')
      }
    >
      <div className="wrap flex justify-between items-center">
        <a
          className="brand"
          href="#home"
          onClick={() => setMobile(false)}
          aria-label="Jaya Surya home"
        >
          <img src={asset('js.svg')} width="41" height="30" alt="" />
          <span>
            Jaya Surya<span>.</span>
          </span>
        </a>
        <nav id="site-nav" aria-label="Portfolio">
          {sections.slice(1).map((s) => (
            <a
              key={s}
              href={'#' + s.toLowerCase()}
              onClick={() => setMobile(false)}
              aria-current={section === s.toLowerCase() ? 'location' : undefined}
            >
              {s}
            </a>
          ))}
        </nav>
        <div className="flex items-center top-actions">
          <button
            className="search-btn"
            onClick={() => {
              setMobile(false)
              search()
            }}
            aria-label="Quick search"
            title="Quick search (Ctrl / ⌘ + K)"
          >
            <Search size={19} />
          </button>
          <a className="resume blue-button" href={resume} download>
            Résumé <Download size={16} />
          </a>
          <button
            className="mobile-toggle"
            ref={menuButton}
            aria-controls="site-nav"
            aria-expanded={mobile}
            aria-label={mobile ? 'Close menu' : 'Open menu'}
            onClick={() => setMobile(!mobile)}
          >
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {mobile && (
        <button
          className="scrim"
          aria-label="Close navigation"
          tabIndex={-1}
          onClick={() => setMobile(false)}
        />
      )}
    </header>
  )
}
function Facts() {
  return (
    <div className="facts">
      <a href="#projects">
        <svg viewBox="0 0 38 38" aria-hidden>
          <path d="M4 11V6q0-2 3-2h9l4 5h11q3 0 3 3v17q0 3-3 3H7q-3 0-3-3Z" fill="#ffbc55" />
          <path d="M3 14h32l-2 15q0 3-3 3H7q-3 0-3-3Z" fill="#fbc961" />
          <path d="m15 20-4 3 4 3m8-6 4 3-4 3m-3-7-2 8" stroke="#1b161e" />
        </svg>
        <span>
          <small>Projects</small>
          <b>06 featured</b>
        </span>
      </a>
      <a href="#approach">
        <svg viewBox="0 0 38 38" aria-hidden>
          <path d="M13 11V7q0-2 2-2h8q2 0 2 2v4" fill="none" />
          <rect x="3" y="10" width="32" height="22" rx="4" fill="#cfabe8" />
          <path d="M4 16q14 12 30 0" fill="none" />
          <rect x="16" y="19" width="6" height="6" rx="1" fill="#ffbb5c" stroke="#201830" />
        </svg>
        <span>
          <small>Approach</small>
          <b>03 steps</b>
        </span>
      </a>
      <a href="#publications">
        <svg viewBox="0 0 38 38" aria-hidden>
          <path d="M4 7h20l5 6v21H4Z" fill="#7abbfc" />
          <path d="M9 3h17l7 7v20H9Z" fill="#98dcf3" />
          <path d="M25 4v8h7M14 16h14M14 21h14M14 26h8" stroke="#1b2639" />
        </svg>
        <span>
          <small>Research</small>
          <b>03 papers</b>
        </span>
      </a>
    </div>
  )
}
const greetings = [
  ['வணக்கம்!', 'ta'],
  ['Hello!', 'en'],
  ['ನಮಸ್ಕಾರ!', 'kn'],
]
function Portrait({ still }: { still: boolean }) {
  const [language, switchTo] = useState(0)
  const [automatic, auto] = useState(true)
  const x = useMotionValue(0),
    y = useMotionValue(0)
  const dx = useSpring(x, { stiffness: 95, damping: 18 }),
    dy = useSpring(y, { stiffness: 95, damping: 18 })
  function track(e: PointerEvent<HTMLDivElement>) {
    if (still || e.pointerType !== 'mouse') return
    const bounds = e.currentTarget.getBoundingClientRect()
    x.set(12 * ((e.clientX - bounds.left) / bounds.width - 0.5))
    y.set(8 * ((e.clientY - bounds.top) / bounds.height - 0.5))
  }
  useEffect(() => {
    if (still || !automatic) return
    const interval = window.setInterval(() => switchTo((l) => (l + 1) % 3), 5800)
    return () => clearInterval(interval)
  }, [still, automatic])
  return (
    <div
      className="artwork"
      onPointerMove={track}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      <div className="stardust" aria-hidden />
      <svg className="cosmos" viewBox="0 0 600 600" aria-hidden>
        <g fill="none" stroke="#abe6cc" strokeOpacity=".4">
          <ellipse cx="306" cy="305" rx="243" ry="232" strokeDasharray="2 6" />
          <ellipse
            cx="302"
            cy="315"
            rx="309"
            ry="139"
            transform="rotate(-29 302 315)"
            strokeDasharray="5 6"
          />
        </g>
        <g className="lights">
          {[
            [112, 164],
            [493, 151],
            [524, 404],
            [74, 379],
            [210, 90],
            [477, 339],
            [51, 317],
            [227, 493],
            [548, 174],
          ].map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={i % 3 === 0 ? 4 : 2.1}
              style={{ animationDelay: i * 0.48 + 's' }}
            />
          ))}
        </g>
        <g>
          {[
            [82, 220, 1.2],
            [461, 68, 0.8],
            [556, 295, 1.3],
            [68, 423, 0.55],
            [511, 109, 0.55],
            [96, 55, 0.52],
            [513, 254, 0.45],
            [175, 53, 0.7],
          ].map(([x, y, k], i) => (
            <g key={i} transform={'translate(' + x + ' ' + y + ') scale(' + k + ')'}>
              <path
                className="spark"
                d="M0-17Q1 0 13 0Q1 1 0 17Q-1 0-13 0Q-1-1 0-17Z"
                fill={['#fad176', '#f4ddff', '#9ee5cd'][i % 3]}
                style={{ animationDelay: i * 0.35 + 's' }}
              />
            </g>
          ))}
        </g>
        <g
          className="plane"
          stroke="#f1deff"
          strokeWidth="2.4"
          strokeLinejoin="round"
          fill="none"
          transform="translate(484 182) rotate(-12)"
        >
          <path d="m0 11 66-11-41 52-4-27Z" fill="#d6affe" stroke="#f7e4ff" />
          <path d="m21 25 45-25-33 32-8 20 13-14 14 8 14-46" fill="#966ea9" />
          <path d="m33 32 19 14L66 0Z" fill="#fffbef" />
          <path d="M12 36Q-5 83-22 57C-28 41 3 45-25 87" strokeDasharray="4 4" strokeWidth="1.6" />
        </g>
      </svg>
      <motion.img
        className="portrait"
        src={asset('portrait.webp')}
        alt="Illustration of Jaya Surya with headphones and a laptop"
        width="1254"
        height="1254"
        style={{ x: still ? 0 : dx, y: still ? 0 : dy }}
        fetchPriority="high"
      />
      <button
        className="greeting"
        onClick={() => {
          auto(false)
          switchTo((l) => (l + 1) % 3)
        }}
        aria-label="Change greeting language"
        title="Tamil · English · Kannada"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={language}
            lang={greetings[language][1]}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: still ? 0 : 0.22 }}
          >
            {greetings[language][0]}
          </motion.span>
        </AnimatePresence>
        <span aria-hidden className="hand">
          👋
        </span>
      </button>
    </div>
  )
}
export function Hero({ still, pause }: { still: boolean; pause: Action }) {
  return (
    <section className="hero" id="home" aria-labelledby="main-title">
      <div className="wrap hero-grid">
        <div className="bio">
          <p className="available">
            <i />
            Open to work
          </p>
          <h1 id="main-title">
            Hi, I’m Jaya Surya.
            <br />
            <em>I build software.</em>
          </h1>
          <p className="pitch">
            I’m a <strong>full-stack developer</strong> and computer science student based in
            Coimbatore, India. I’m drawn to SaaS, applied AI and the everyday problems people solve
            by hand.
          </p>
          <div className="hero-links flex items-center">
            <a className="lavender-button" href="#projects">
              View projects <ArrowDown size={18} />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="social">
              <Github size={21} /> GitHub <ArrowUpRight size={14} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="social">
              <Linkedin size={21} />
              LinkedIn <ArrowUpRight size={14} />
            </a>
            <a
              href={'mailto:' + profile.email}
              className="mail-icon"
              aria-label="Email Jaya Surya"
              title="Email me"
            >
              <Mail size={21} />
            </a>
          </div>
          <Facts />
        </div>
        <Portrait still={still} />
      </div>
      <img src={asset('kovai.webp')} alt="" className="horizon" width="2172" height="724" />
      <button
        className="pause"
        aria-label={still ? 'Play animations' : 'Pause animations'}
        title={still ? 'Play animations' : 'Pause animations'}
        onClick={pause}
      >
        {still ? <Play size={14} /> : <Pause size={14} />}
      </button>
    </section>
  )
}
