import { ArrowUp } from 'lucide-react'

const links = [
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const go = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const top = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="border-t border-border/60 bg-bg-muted/30">
      <div className="container-shell py-10 md:py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border-light bg-bg-elevated font-display text-sm font-semibold text-accent">
                J
              </span>
              <span className="font-display text-[15px] font-semibold tracking-tight text-text">
                Jerald C. Reyes
              </span>
            </div>
            <p className="text-[13px] text-text-dim max-w-[280px] leading-[1.7]">
              Web developer building clean, responsive, and reliable web applications.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => { e.preventDefault(); go(l.href) }}
                className="text-[13px] text-text-muted hover:text-accent transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          <button
            onClick={top}
            className="inline-flex items-center gap-2 self-start md:self-auto text-[13px] text-text-muted hover:text-text transition-colors group"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-bg-elevated group-hover:border-accent/40 group-hover:text-accent transition-all">
              <ArrowUp className="h-4 w-4" />
            </span>
          </button>
        </div>

        <div className="mt-10 pt-6 border-t border-border/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[12px] text-text-dim">
            &copy; {new Date().getFullYear()} Jerald C. Reyes. All rights reserved.
          </p>
          <p className="text-[12px] text-text-dim">
            Built with React, Tailwind & Three.js
          </p>
        </div>
      </div>
    </footer>
  )
}
