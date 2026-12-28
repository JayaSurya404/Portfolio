import { useRef, useState, type PointerEvent } from 'react'
import { motion, useSpring } from 'motion/react'
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Download,
  Trophy,
  FileText,
} from 'lucide-react'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './ui/accordion'
import { profile, publications, resume, asset } from '@/data'
export function About() {
  return (
    <section id="about" className="paper-section about wrap">
      <div>
        <span className="label">About me</span>
        <h2>
          What makes me <em>curious.</em>
        </h2>
        <p>
          I’m Jaya Surya G S, a computer science student at Sri Shakthi Institute of Engineering and
          Technology in Coimbatore.
        </p>
        <p>
          I launched my first website in my first year of college. Since then, I’ve found that one
          of my favourite parts of building software happens before I write any code. I get to learn
          how someone else does their job.
        </p>
        <p>
          Whether it’s a pharmacist checking stock or a sales rep keeping track of calls, I’m
          curious about the little workarounds people rely on. That’s often where I find an idea
          worth building.
        </p>
        <div className="award flex items-center">
          <Trophy size={24} />
          <span>
            <b>Second prize · Sarvam 2026</b>
            <br />
            Project Expo, EASA College
          </span>
        </div>
      </div>
      <div id="publications">
        <span className="label">Publications</span>
        <h2>
          In <em>print.</em>
        </h2>
        <Accordion type="single" defaultValue="0" collapsible>
          {publications.map(([name, journal, time, id, desc], i) => (
            <AccordionItem key={id} value={String(i)} className="paper">
              <AccordionTrigger>
                <span className="flex items-center gap-3">
                  <FileText size={20} />
                  {name}
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <p>{desc}</p>
                <b>
                  {journal} · {time}
                </b>
                <small>Paper ID {id}</small>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
function Badge({ still }: { still: boolean }) {
  const angle = useSpring(-7, { damping: 7, stiffness: 110, mass: 1 })
  const origin = useRef(0)
  const holding = useRef(false)
  function start(e: PointerEvent<HTMLDivElement>) {
    if (still || !e.isPrimary) return
    origin.current = e.clientX + angle.get() * 5
    e.currentTarget.setPointerCapture(e.pointerId)
    holding.current = true
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    if (holding.current && !still)
      angle.jump(Math.min(30, Math.max(-30, (origin.current - e.clientX) / 5)))
  }
  function release() {
    holding.current = false
    angle.set(-7)
  }
  return (
    <div className="hang">
      <motion.div
        className="pass"
        style={{ rotate: still ? -6 : angle }}
        onPointerDown={start}
        onPointerMove={move}
        onLostPointerCapture={release}
        onPointerCancel={release}
        onPointerUp={release}
      >
        <div className="strap">
          JAYA SURYA
          <span />
        </div>
        <div className="badge">
          <span className="slot" />
          <img
            className="headshot"
            draggable="false"
            src={asset('jaya-surya.webp')}
            alt="Jaya Surya G S"
            width="1254"
            height="1254"
            loading="lazy"
          />
          <div>
            <strong>Jaya Surya G S</strong>
            <p>Full-stack developer</p>
          </div>
          <div className="badge-foot">
            <span>@JayaSurya404</span>
            <i aria-hidden />
          </div>
        </div>
      </motion.div>
    </div>
  )
}
export function Contact({ still }: { still: boolean }) {
  const [state, update] = useState<'idle' | 'ok' | 'manual'>('idle')
  const address = useRef<HTMLAnchorElement>(null)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      update('ok')
    } catch {
      const s = window.getSelection()
      if (s && address.current) {
        s.removeAllRanges()
        const r = new Range()
        r.selectNodeContents(address.current)
        s.addRange(r)
      }
      update('manual')
    }
    window.setTimeout(() => update('idle'), 3000)
  }
  return (
    <footer id="contact">
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <span className="label">Contact</span>
          <h2>
            Let’s <em>talk.</em>
          </h2>
          <p>I’m open to software engineering roles and internships across India.</p>
          <div className="address">
            <Mail size={21} />
            <a ref={address} href={'mailto:' + profile.email}>
              {profile.email}
            </a>
            <button aria-label="Copy email address" title="Copy email address" onClick={copy}>
              {state === 'ok' ? <Check size={18} /> : <Copy size={18} />}
            </button>
            <span className="feedback" role="status">
              {state === 'ok'
                ? 'Email copied'
                : state === 'manual'
                  ? 'Email selected. Copy it with your device’s copy command.'
                  : ''}
            </span>
          </div>
          <div className="contact-links flex items-center flex-wrap gap-5">
            <a className="lavender-button" href={resume} download>
              Résumé <Download size={17} />
            </a>
            <a className="social" href={profile.github} target="_blank" rel="noreferrer">
              <Github size={19} />
              GitHub <ArrowUpRight size={13} />
            </a>
            <a className="social" href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={19} />
              LinkedIn <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
        <Badge still={still} />
      </div>
      <div className="wrap footerline flex justify-between items-center">
        <small>© 2026 Jaya Surya G S</small>
        <a href="#home">
          Back to top <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  )
}
