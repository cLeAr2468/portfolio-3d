import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

const items = [
  { id: 'home', label: 'Overview' },
  { id: 'work', label: 'Projects' },
  { id: 'services', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Get in touch' },
]

export default function SubNavbar() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const go = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="fixed top-[72px] left-0 right-0 z-40 bg-bg/70 backdrop-blur-lg border-b border-border/50">
      <div className="container-shell flex items-center justify-between h-[52px] gap-4">
        <div className="hidden md:flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase text-text-dim shrink-0">
          <span className="text-accent">●</span>
          <span>Portfolio / 2026</span>
        </div>

        <nav
          className="flex items-center gap-1 overflow-x-auto w-full md:w-auto md:justify-end [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Section navigation"
        >
          {items.map((item) => {
            const isActive = active === item.id
            return (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className={cn(
                  'relative shrink-0 px-3 py-2 text-[12px] tracking-wide transition-colors duration-200 whitespace-nowrap',
                  isActive ? 'text-accent' : 'text-text-dim hover:text-text-muted'
                )}
              >
                {item.label}
                <span
                  className={cn(
                    'absolute bottom-0 left-3 right-3 h-px bg-accent transition-all duration-300',
                    isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                  )}
                />
              </button>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
