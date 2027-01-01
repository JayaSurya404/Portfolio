import { projectLinks } from '@/projectLinks'
import { useRef, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight, List, PanelsTopLeft, Github, X } from 'lucide-react'
import { projects, categories, profile, asset, type Project } from '@/data'
import { Button } from './ui/button'
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogClose } from './ui/dialog'

export function ProjectDialog({
  item,
  pool,
  choose,
}: {
  item: Project | null
  pool: readonly Project[]
  choose: (p: Project | null) => void
}) {
  const scroll = useRef<HTMLDivElement>(null)
  const last = useRef<Project>(projects[0])
  if (item) last.current = item
  const current = item ?? last.current
  const group = pool.includes(current) ? pool : projects
  return (
    <Dialog
      open={!!item}
      onOpenChange={(open) => {
        if (!open) choose(null)
      }}
    >
      <DialogContent
        className="case sm:max-w-[1080px] rounded-3xl gap-0 p-0 overflow-hidden"
        showCloseButton={false}
      >
        <div ref={scroll} className="max-h-[90dvh] overflow-auto overscroll-contain">
          <div className="case-top sticky top-0 z-10 flex justify-between items-center gap-4">
            <span className="eyebrow">{current.subtitle}</span>
            <DialogClose asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label="Close project"
                className="rounded-full"
              >
                <X />
              </Button>
            </DialogClose>
          </div>
          <motion.div
            className="case-main"
            key={current.repo}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.24 }}
          >
            <div>
              <DialogTitle className="display mb-5">{current.title}</DialogTitle>
              <DialogDescription className="text-base leading-relaxed">
                {current.problem}
              </DialogDescription>
              <h3 className="mb-2 mt-5 font-bold text-lg">Implementation</h3>
              <p className="text-muted-foreground leading-relaxed">{current.build}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {current.tools.map((t) => (
                  <span key={t} className="rounded-full border px-3 py-1.5 text-sm text-zinc-300">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="workflow">
              <h3 className="eyebrow">Project walkthrough</h3>
              <ol>
                {current.flow.map(([title, detail], i) => (
                  <li key={title}>
                    <span aria-hidden>0{i + 1}</span>
                    <div>
                      <strong>{title}</strong>
                      <p>{detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
          <div className="case-footer flex flex-wrap items-center gap-3">
            <Button asChild className="rounded-full h-11">
              <a href={projectLinks[current.repo]} target="_blank" rel="noopener noreferrer">
                {current.repo === 'classmate-ai' ? 'Install guide' : 'Vercel'}
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="outline" className="rounded-full h-11">
              <a href={profile.github + '/' + current.repo} target="_blank" rel="noopener noreferrer">
                <Github aria-hidden="true" />
                GitHub
              </a>
            </Button>
            {group.length > 1 && (
              <Button
                variant="ghost"
                className="w-full sm:w-auto sm:ml-auto"
                onClick={() => {
                  choose(group[(group.indexOf(current) + 1) % group.length])
                  scroll.current?.scrollTo({ top: 0, behavior: 'instant' })
                }}
              >
                Next project
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

type Choose = (item: Project, pool: readonly Project[]) => void
export default function Projects({ choose }: { choose: Choose }) {
  const [focus, setFocus] = useState<Project>(projects[0])
  const [list, setList] = useState(false)
  const [tag, setTag] = useState<(typeof categories)[number]>('All')
  const filtered = projects.filter((p) => tag === 'All' || tag === p.tag)
  const open = (p: Project) => choose(p, filtered)
  const change = (t: typeof tag) => {
    setTag(t)
    setFocus(projects.find((p) => t === 'All' || t === p.tag)!)
  }
  return (
    <section id="projects" className="paper-section wrap">
      <div className="intro-heading">
        <span className="label">Selected projects</span>
        <h2>
          What I’ve <em>built.</em>
        </h2>
      </div>
      <div className="project-controls flex items-center justify-between">
        <div className="flex filters" role="group" aria-label="Filter projects">
          {categories.map((t) => (
            <button key={t} aria-pressed={tag === t} onClick={() => change(t)}>
              {t === 'AI' ? <>AI</> : t}
            </button>
          ))}
        </div>
        <div className="layout-buttons flex" role="group" aria-label="Layout">
          {[PanelsTopLeft, List].map((Icon, i) => (
            <button
              key={i}
              aria-label={i ? 'List view' : 'Gallery view'}
              aria-pressed={!!i === list}
              onClick={() => setList(!!i)}
            >
              <Icon size={18} />
            </button>
          ))}
        </div>
      </div>
      <div className={list ? 'project-list' : 'project-gallery'} data-count={filtered.length}>
        {filtered.map((p) => {
          const index = projects.indexOf(p)
          const active = focus === p
          return (
            <button
              key={p.repo}
              className={'work-card' + (active ? ' selected' : '')}
              aria-haspopup="dialog"
              aria-label={'Open ' + p.title}
              onFocus={() => setFocus(p)}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setFocus(p)
              }}
              onClick={() => open(p)}
            >
              <span className="art">
                {index === 2 || index === 5 ? (
                  <img
                    className="special-cover"
                    src={asset(index === 2 ? 'map.svg' : 'violin.svg')}
                    alt=""
                  />
                ) : (
                  <img
                    src={asset('projects.webp')}
                    alt=""
                    loading="lazy"
                    width="1536"
                    height="1024"
                    style={
                      {
                        '--col': (index % 3) * 1.03 + 0.515,
                        '--row': Math.floor(index / 3) * 1.03 + 0.515,
                        left: -((index % 3) * 103 + 1.5) + '%',
                        top: -(Math.floor(index / 3) * 103 + 1.5) + '%',
                      } as React.CSSProperties
                    }
                  />
                )}
              </span>
              <span className="number">0{index + 1}</span>
              <span className="vertical">{p.title}</span>
              <span className="summary">
                <span className="text-left">
                  <strong>{p.title}</strong>
                  <span>{p.subtitle}</span>
                </span>
                <span className="project-link">
                  <ArrowUpRight size={21} />
                </span>
              </span>
            </button>
          )
        })}
      </div>
      <a
        href={profile.github + '?tab=repositories'}
        className="ink-link"
        target="_blank"
        rel="noreferrer"
      >
        <Github size={18} />
        All repositories on GitHub <ArrowUpRight size={17} />
      </a>
    </section>
  )
}
