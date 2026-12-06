import { useState, useEffect } from 'react'
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const links = [
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

function getInitialTheme() {
  if (typeof document === 'undefined') return 'dark'
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try { localStorage.setItem('theme', theme) } catch (e) {}
  }, [theme])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onResize = () => { if (window.innerWidth >= 768) setOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [open])

  const go = (href) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const toggleTheme = () => {
    const root = document.documentElement
    root.classList.add('theme-transition')
    window.clearTimeout(window.__themeTransitionTimeout)
    window.__themeTransitionTimeout = window.setTimeout(() => {
      root.classList.remove('theme-transition')
    }, 450)
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled ? 'bg-bg/80 backdrop-blur-xl border-b border-border/60' : 'bg-transparent'
      )}
    >
      <div className="container-shell flex items-center justify-between h-[72px]">
        <a href="#home" onClick={(e) => { e.preventDefault(); go('#home') }} className="flex items-center gap-3 group">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-border-light bg-bg-elevated font-display text-sm font-semibold text-accent transition-transform duration-300 group-hover:scale-105">
            J
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-accent" />
          </span>
          <span className="font-display text-[15px] font-semibold tracking-tight text-text">
            Jerald Reyes
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => { e.preventDefault(); go(l.href) }}
              className="text-sm text-text-muted hover:text-text transition-colors duration-200 relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg-elevated text-text-muted hover:text-accent hover:border-accent/40 transition-all duration-200"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <span className="hidden lg:inline-flex items-center gap-2 text-xs text-text-dim mr-1">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            Open to opportunities
          </span>
          <Button size="sm" onClick={() => go('#contact')}>
            Let&apos;s talk <ArrowUpRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg-elevated text-text-muted hover:text-accent transition-all duration-200"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg-elevated text-text"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          'md:hidden overflow-hidden transition-all duration-300 border-b border-border/60 bg-bg/95 backdrop-blur-xl',
          open ? 'max-h-96' : 'max-h-0 border-transparent'
        )}
      >
        <div className="container-shell py-5 flex flex-col gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => { e.preventDefault(); go(l.href) }}
              className="py-3 text-base text-text-muted hover:text-text transition-colors border-b border-border/40 last:border-0"
            >
              {l.label}
            </a>
          ))}
          <div className="pt-4">
            <Button className="w-full" onClick={() => go('#contact')}>
              Let&apos;s talk <ArrowUpRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
