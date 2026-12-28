import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { stops } from '@/data'
const skills = [
  'TypeScript',
  'Next.js',
  'React',
  'Node.js',
  'Python',
  'FastAPI',
  'Supabase',
  'PostgreSQL',
  'MongoDB',
  'Express.js',
  'Tailwind CSS',
  'Git',
]
function Train() {
  return (
    <svg
      className="train"
      aria-hidden
      viewBox="0 0 160 34"
      stroke="#1b1b18"
      strokeWidth="2"
      strokeLinejoin="round"
      fill="#cdb4ff"
    >
      <path d="M2 7H125L137 4Q146 4 156 23Q159 28 152 28H2Z" />
      <path d="M3 22h151v4H3Z" fill="#ffc436" strokeWidth="1" />
      <path d="M54 7v21m51-21v21M74 7l-6-6h14L76 7M15 7V4h21v3" fill="none" />
      {Array.from({ length: 10 }, (_, i) => (
        <rect
          key={i}
          height="6"
          width="8"
          rx="1.3"
          x={7 + i * 13}
          y="12"
          fill="#fffde9"
          strokeWidth="1.5"
        />
      ))}
      <path d="M136 10h9l6 9h-15Z" fill="#6cc6e3" />
      {[10, 43, 62, 97, 116, 141].map((n) => (
        <circle key={n} cx={n} cy={30} r="3" fill="#222" />
      ))}
    </svg>
  )
}
export function Journey({ still }: { still: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 72%'] })
  const distance = useTransform(scrollYProgress, [0, 0.48, 1], ['7%', '50%', '92%'])
  return (
    <>
      <div className="ticker" aria-label={'My stack: ' + skills.join(', ')}>
        <div className="ticker-line" aria-hidden>
          {[0, 1].map((i) => (
            <div key={i}>
              {skills.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <section className="wrap paper-section journey" id="approach" ref={ref}>
        <div className="intro-heading">
          <span className="label">My approach</span>
          <h2>
            How I <em>work.</em>
          </h2>
        </div>
        <div className="stations">
          {stops.map((s, i) => (
            <article key={s.city}>
              <div className="location">
                <div className="sign">
                  <span lang="ta">{s.language}</span>
                  <b>{s.city}</b>
                  <small>
                    PF {i + 1} · {s.stage}
                  </small>
                </div>
                <i />
                <i />
              </div>
              <div className="station-description">
                <span className="label">{s.time}</span>
                <h3>{s.place}</h3>
                <p>{s.body}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="rail" aria-hidden>
          <motion.div style={{ left: still ? '50%' : distance }}>
            <Train />
          </motion.div>
        </div>
      </section>
    </>
  )
}
