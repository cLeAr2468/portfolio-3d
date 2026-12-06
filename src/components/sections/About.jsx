import { motion } from 'framer-motion'
import { GraduationCap, MapPin, ArrowUpRight } from 'lucide-react'

const tools = ['HTML5', 'CSS3', 'JavaScript', 'React JS', 'Tailwind CSS', 'PHP', 'MySQL', 'Git']

const values = [
  { title: 'Clean & usable', text: 'Interfaces that feel simple and clear.' },
  { title: 'Fast learner', text: 'Always improving and adapting to new tools.' },
  { title: 'Reliable', text: 'Focused on building systems that work well.' },
]

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36 lg:py-40 overflow-hidden">
      <div className="container-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left visual */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative max-w-[480px] mx-auto lg:mx-0">
              <div className="relative aspect-[4/5] rounded-[28px] border border-border/70 bg-gradient-to-b from-[#1b1d18] via-[#141514] to-[#101110] overflow-hidden">
                {/* decorative background */}
                <div className="absolute inset-0" style={{
                  backgroundImage: 'radial-gradient(circle at 30% 30%, rgba(198,240,106,0.18), transparent 45%), radial-gradient(circle at 75% 70%, rgba(138,230,200,0.12), transparent 40%)'
                }} />
                <div className="absolute inset-0 opacity-[0.2]" style={{
                  backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
                  backgroundSize: '56px 56px'
                }} />

                {/* Abstract portrait composition */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="h-44 w-44 md:h-56 md:w-56 rounded-full border border-accent/30 flex items-center justify-center">
                      <div className="h-32 w-32 md:h-40 md:w-40 rounded-full border border-accent/20 flex items-center justify-center bg-accent/[0.04]">
                        <span className="font-display text-6xl md:text-7xl font-semibold text-accent/90 tracking-tight">J.</span>
                      </div>
                    </div>
                    <div className="absolute -top-4 -right-6 h-20 w-20 rounded-full border border-white/10" />
                    <div className="absolute -bottom-6 -left-8 h-28 w-28 rounded-full border border-accent/10" />
                    <div className="absolute top-1/2 -right-16 h-px w-16 bg-gradient-to-r from-accent/40 to-transparent hidden md:block" />
                  </div>
                </div>

                {/* bottom caption */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-7 bg-gradient-to-t from-[#0a0a0b]/90 via-[#0a0a0b]/30 to-transparent">
                  <p className="font-display text-xl text-text/90 tracking-tight">Jerald C. Reyes</p>
                  <p className="text-sm text-text-muted mt-1">Web Developer</p>
                </div>
              </div>

              {/* floating card */}
              <div className="absolute -bottom-5 -right-2 md:-right-6 bg-bg-elevated/90 backdrop-blur-md border border-border rounded-2xl px-5 py-4 shadow-[0_10px_40px_rgba(0,0,0,0.35)]">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/10 text-accent">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-text-dim">Based in</p>
                    <p className="text-sm text-text">Sta. Margarita, Samar</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 lg:pt-4"
          >
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="inline-block h-px w-8 bg-accent" />
              <span className="text-[12px] tracking-[0.28em] uppercase text-text-muted">About</span>
            </div>
            <h2 className="display-title text-[clamp(2rem,5vw,3.6rem)] font-semibold text-text mb-7">
              A developer focused on
              <span className="block text-text-muted">practical, user-friendly solutions.</span>
            </h2>
            <div className="space-y-5 text-[15px] md:text-[16px] leading-[1.9] text-text-muted max-w-[620px]">
              <p>
                I&apos;m Jerald, an aspiring Web Developer with experience building responsive web applications
                and management systems using PHP, React, Tailwind CSS, HTML, CSS, and MySQL. I enjoy creating
                clean, user-friendly interfaces and developing functional systems that improve efficiency and
                user experience.
              </p>
              <p>
                I&apos;ve worked on projects like library and laundry management systems, gaining hands-on
                experience in frontend and backend development, database management, and responsive design.
                I&apos;m a fast learner, adaptable, and passionate about continuously improving my skills while
                building modern and reliable web applications.
              </p>
            </div>

            <div className="mt-8 flex items-start gap-4 rounded-2xl border border-border/70 bg-bg-elevated/40 p-5 max-w-[620px]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-[15px] font-semibold text-text">Bachelor of Science in Information Technology</p>
                <p className="text-sm text-text-muted mt-1">North West Samar State University &middot; S.Y. 2021&ndash;2025</p>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 py-8 border-y border-border/60">
              {values.map((v) => (
                <div key={v.title}>
                  <p className="font-display text-[15px] font-semibold text-text mb-1.5">{v.title}</p>
                  <p className="text-[13px] leading-[1.7] text-text-dim">{v.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <p className="text-[11px] tracking-[0.22em] uppercase text-text-dim mb-4">Toolbox</p>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="inline-flex items-center rounded-full border border-border bg-bg-elevated/50 px-4 py-2 text-[12px] text-text-muted"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="group inline-flex items-center gap-2 text-sm font-medium text-accent hover:opacity-80 transition-colors"
              >
                <span className="border-b border-accent/40 group-hover:border-accent pb-0.5">Let&apos;s build something together</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
