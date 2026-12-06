import { Suspense, lazy } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'

const HeroScene = lazy(() => import('@/components/HeroScene'))

const stats = [
  { value: '4+', label: 'Projects built' },
  { value: '2', label: 'Industry roles' },
  { value: '10+', label: 'Technologies' },
]

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Hero() {
  const { scrollY } = useScroll()
  const sceneY = useTransform(scrollY, [0, 800], [0, 140])
  const sceneRotate = useTransform(scrollY, [0, 800], [0, -10])
  const sceneScale = useTransform(scrollY, [0, 800], [1, 0.9])
  const textY = useTransform(scrollY, [0, 800], [0, 60])
  const glowY = useTransform(scrollY, [0, 800], [0, -80])

  const go = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      className="relative min-h-[100svh] pt-[156px] md:pt-[176px] pb-14 md:pb-20 overflow-hidden grain-overlay"
    >
      {/* Background accents */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div style={{ y: glowY }} className="absolute top-[-10%] left-[-5%] h-[520px] w-[520px] rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute bottom-[10%] right-[5%] h-[380px] w-[380px] rounded-full bg-accent-2/10 blur-[100px]" />
        <div className="absolute inset-0 opacity-[0.18]" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '72px 72px'
        }} />
      </div>

      <div className="container-shell relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center min-h-[calc(100svh-210px)]">
        {/* Left content */}
        <motion.div style={{ y: textY }} className="lg:col-span-6 xl:col-span-6 pt-4 lg:pt-0 order-2 lg:order-1">
          <motion.div custom={0} variants={reveal} initial="hidden" animate="show" className="inline-flex items-center gap-3 mb-7">
            <span className="inline-block h-px w-8 bg-accent" />
            <span className="text-[12px] tracking-[0.28em] uppercase text-text-muted">
              Web Developer
            </span>
          </motion.div>

          <motion.h1
            custom={1}
            variants={reveal}
            initial="hidden"
            animate="show"
            className="display-title text-[clamp(2.6rem,7.5vw,5.4rem)] font-semibold text-text max-w-[720px]"
          >
            Building clean web
            <span className="block text-gradient">experiences</span>
            that work beautifully.
          </motion.h1>

          <motion.p
            custom={2}
            variants={reveal}
            initial="hidden"
            animate="show"
            className="mt-7 max-w-[520px] text-[16px] md:text-[17px] leading-[1.8] text-text-muted"
          >
            I&apos;m Jerald C. Reyes, an aspiring web developer from Sta. Margarita, Samar.
            I build responsive, user-friendly web applications with modern tools and a focus on
            clean, reliable solutions.
          </motion.p>

          <motion.div
            custom={3}
            variants={reveal}
            initial="hidden"
            animate="show"
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button size="lg" onClick={() => go('work')}>
              View my work <ArrowUpRight className="h-4 w-4" />
            </Button>
            <button
              onClick={() => go('about')}
              className="group inline-flex items-center gap-3 text-sm text-text-muted hover:text-text transition-colors"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-light bg-white/[0.02] transition-all duration-300 group-hover:border-accent/60 group-hover:bg-accent/5">
                <Play className="h-4 w-4 ml-0.5 text-accent" />
              </span>
              <span className="tracking-wide">About me</span>
            </button>
          </motion.div>

          <motion.div
            custom={4}
            variants={reveal}
            initial="hidden"
            animate="show"
            className="mt-14 pt-8 border-t border-border/60 flex flex-wrap gap-x-10 gap-y-6"
          >
            {stats.map((s) => (
              <div key={s.label} className="min-w-[90px]">
                <div className="font-display text-2xl md:text-[28px] font-semibold text-text tracking-tight">{s.value}</div>
                <div className="mt-1 text-[12px] tracking-wide uppercase text-text-dim">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right 3D */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          style={{ y: sceneY, rotateZ: sceneRotate, scale: sceneScale }}
          className="lg:col-span-6 xl:col-span-6 relative order-1 lg:order-2 h-[340px] sm:h-[420px] md:h-[520px] lg:h-[640px]"
        >
          <div className="absolute inset-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[75%] w-[75%] rounded-full bg-accent/[0.07] blur-3xl" />
            <Suspense fallback={<div className="absolute inset-0 flex items-center justify-center"><div className="h-24 w-24 rounded-full border border-accent/20 border-t-accent/70 animate-spin" /></div>}>
              <HeroScene />
            </Suspense>
          </div>
          {/* Floating tag */}
          <div className="absolute bottom-4 left-4 md:bottom-8 md:left-2 z-10 hidden sm:flex items-center gap-3 rounded-full border border-border/70 bg-bg-elevated/70 backdrop-blur-md px-4 py-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 text-accent">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            </span>
            <div>
              <p className="text-[11px] text-text-dim uppercase tracking-wider">Live interaction</p>
              <p className="text-xs text-text-muted">Drag your cursor around</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-text-dim">
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <ArrowDown className="h-4 w-4 animate-bounce text-accent/70" />
      </div>
    </section>
  )
}
