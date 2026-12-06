import { motion } from 'framer-motion'
import { Code2, Server, Database, Wrench } from 'lucide-react'

const services = [
  {
    icon: Code2,
    num: '01',
    title: 'Frontend Development',
    description: 'Responsive, user-friendly interfaces built with modern web technologies and clean, maintainable code.',
    points: ['HTML, CSS, JavaScript', 'React JS & Tailwind CSS', 'Bootstrap 5'],
  },
  {
    icon: Server,
    num: '02',
    title: 'Backend Development',
    description: 'Server-side functionality and application logic that power reliable and practical web systems.',
    points: ['PHP', 'Node.js', 'Laravel'],
  },
  {
    icon: Database,
    num: '03',
    title: 'Database Management',
    description: 'Organized data structures and queries that keep applications efficient, accurate, and easy to manage.',
    points: ['MySQL', 'SQL Server (Basic)', 'Data handling'],
  },
  {
    icon: Wrench,
    num: '04',
    title: 'Tools & Workflow',
    description: 'A practical development workflow for building, testing, and maintaining projects with confidence.',
    points: ['Git & GitHub', 'XAMPP', 'Responsive design'],
  },
]

export default function Services() {
  return (
    <section id="services" className="relative py-28 md:py-36 lg:py-40 bg-bg-elevated/40 border-y border-border/50">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-[10%] h-[300px] w-[300px] rounded-full bg-accent/5 blur-[100px]" />
      </div>
      <div className="container-shell relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 mb-14 md:mb-18">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="inline-block h-px w-8 bg-accent" />
              <span className="text-[12px] tracking-[0.28em] uppercase text-text-muted">Skills</span>
            </div>
            <h2 className="display-title text-[clamp(2rem,5vw,3.8rem)] font-semibold text-text">
              What I can
              <span className="block text-gradient">help you with.</span>
            </h2>
          </div>
          <div className="lg:col-span-7 lg:flex lg:items-end lg:justify-end">
            <p className="max-w-[480px] text-[15px] leading-[1.9] text-text-muted">
              From frontend interfaces to backend logic and databases, I use practical tools to build
              web applications that are clean, functional, and easy to use.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative rounded-2xl border border-border/70 bg-bg/60 p-7 md:p-8 hover:border-accent/30 transition-all duration-300 hover:bg-bg-muted/40"
              >
                <div className="flex items-start justify-between gap-4 mb-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border-light bg-bg-elevated text-accent group-hover:bg-accent/10 group-hover:border-accent/30 transition-all duration-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-display text-sm text-text-dim/60 tracking-wider">{service.num}</span>
                </div>
                <h3 className="font-display text-xl md:text-[22px] font-semibold tracking-tight text-text mb-3">
                  {service.title}
                </h3>
                <p className="text-[14px] leading-[1.8] text-text-muted mb-6 max-w-[360px]">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {service.points.map((p) => (
                    <span key={p} className="inline-flex items-center gap-2 text-[12px] text-text-dim">
                      <span className="h-1 w-1 rounded-full bg-accent/80" />
                      {p}
                    </span>
                  ))}
                </div>
                <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-accent/0 to-transparent group-hover:via-accent/40 transition-all duration-500" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
