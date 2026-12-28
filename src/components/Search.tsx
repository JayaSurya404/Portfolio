import { useState } from 'react'
import { Folder, Layers, Search } from 'lucide-react'
import { projects, sections, type Project } from '@/data'
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './ui/dialog'

type SearchProps = {
  show: boolean
  close: () => void
  open: (item: Project) => void
}
export function CommandMenu({ show, close, open }: SearchProps) {
  const [query, setQuery] = useState(''),
    [cursor, setCursor] = useState(0)
  const move = (section: string) => {
    location.hash = section.toLowerCase()
  }
  const results = [
    ...sections.map((s) => ({
      title: s,
      label: 'Section',
      text: s,
      icon: Layers,
      run: () => move(s),
    })),
    ...projects.map((p) => ({
      title: p.title,
      label: 'Project',
      text: [p.title, p.subtitle, ...p.tools].join(' '),
      icon: Folder,
      run: () => open(p),
    })),
  ].filter((r) => r.text.toLowerCase().includes(query.trim().toLowerCase()))
  const run = (i: number) => {
    if (!results[i]) return
    close()
    requestAnimationFrame(results[i].run)
  }
  const focus = (i: number) => {
    if (results.length === 0) return
    const n = (i + results.length) % results.length
    setCursor(n)
    document
      .getElementById('option-' + n)
      ?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }
  return (
    <Dialog
      open={show}
      onOpenChange={(v) => {
        if (!v) close()
      }}
    >
      <DialogContent className="gap-0 bg-[#101016] sm:max-w-lg p-0 rounded-2xl overflow-hidden">
        <DialogTitle className="sr-only">Quick search</DialogTitle>
        <DialogDescription className="sr-only">
          Find a project by tool or name or jump to a section.
        </DialogDescription>
        <label className="flex gap-3 items-center p-4 border-b pr-12">
          <Search size={18} />
          <input
            autoFocus
            className="outline-none focus-visible:outline-none flex-1 min-w-0"
            role="combobox"
            aria-controls="results"
            aria-expanded="true"
            aria-label="Search portfolio"
            aria-activedescendant={results[cursor] ? 'option-' + cursor : undefined}
            placeholder="Search projects, tools or sections"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setCursor(0)
              document.getElementById('results')?.scrollTo(0, 0)
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault()
                focus(cursor + (e.key === 'ArrowDown' ? 1 : -1))
              }
              if (e.key === 'Enter') run(cursor)
            }}
          />
        </label>
        <div
          id="results"
          role="listbox"
          aria-label="Matches"
          className="max-h-[55svh] overflow-auto p-2"
        >
          {results.map(({ title, label, icon: Icon }, i) => (
            <button
              key={title}
              role="option"
              aria-selected={i === cursor}
              id={'option-' + i}
              className="flex w-full items-center gap-3 p-3 rounded-lg aria-selected:bg-white/10"
              tabIndex={-1}
              onPointerMove={() => setCursor(i)}
              onClick={() => run(i)}
            >
              <Icon size={17} className="text-primary" />
              {title}
              <small className="ml-auto text-muted-foreground">{label}</small>
            </button>
          ))}
          {!results.length && (
            <p className="p-6 text-muted-foreground">No matches. Try React, voice or projects.</p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
