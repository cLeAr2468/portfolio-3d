import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import ProjectRating from '@/components/ProjectRating'

const projects = [
  {
    index: '01',
    slug: 'it-support-system-assistant',
    name: 'IT Support & System Assistant',
    category: 'Private Company • Aug 2025 – Mar 2026',
    description: 'Provided IT support and system maintenance while assisting with accounting operations and staff training across multiple sale centers, improving efficiency and reducing manual tracking.',
    tags: ['System Admin', 'Hardware Support', 'Reporting', 'Staff Training'],
    color: '#c6f06a',
    bg: 'from-[#1a2a12] via-[#141a14] to-[#101210]',
  },
  {
    index: '02',
    slug: 'eaccess-system',
    name: 'EAccess System',
    category: 'Ebiyahe Services Co. • Feb 2025 – Apr 2025',
    description: 'Developed responsive frontend interfaces and improved user experience for the EAccess System during my internship, focusing on clean design and functional performance.',
    tags: ['React.js', 'Tailwind CSS', 'JavaScript'],
    color: '#8ae6c8',
    bg: 'from-[#102420] via-[#111a18] to-[#0f1212]',
  },
  {
    index: '03',
    slug: 'nwssu-san-jorge-campus-library',
    name: 'NWSSU San Jorge Campus Library',
    category: 'Web Project',
    description: 'A library website built to provide accessible information and resources for the NWSSU San Jorge Campus learning community.',
    tags: ['Web Development', 'Responsive Design'],
    color: '#f2c6a0',
    bg: 'from-[#2a1f16] via-[#1a1612] to-[#121110]',
    links: [
      { label: 'Website', url: 'https://library-website-gold.vercel.app/' },
    ],
  },
  {
    index: '04',
    slug: 'pit-learning-resources-center',
    name: 'PIT Learning Resources Center',
    category: 'Web Project',
    description: 'A learning resources center website developed to support students and staff with easy access to library services and information.',
    tags: ['Web Development', 'Responsive Design'],
    color: '#cdb7ff',
    bg: 'from-[#1f1a2a] via-[#17141d] to-[#111013]',
    links: [
      { label: 'Website', url: 'https://lrc.pit.edu.ph/' },
    ],
  },
  {
    index: '05',
    slug: 'online-library-management',
    name: 'Online Library Management',
    category: 'Full-Stack Capstone Project',
    description: 'Built a web-based library system with book reservation, student management, dynamic search, and an admin dashboard for efficient library operations.',
    tags: ['PHP', 'MySQL', 'Bootstrap 5', 'AJAX'],
    color: '#9ad7ff',
    bg: 'from-[#16222a] via-[#12181d] to-[#101214]',
  },
  {
    index: '06',
    slug: 'laundry-shop-management',
    name: 'Laundry Shop Management',
    category: 'Frontend Capstone Project',
    description: 'Developed a responsive frontend for a laundry management system with order tracking, status updates, payment processing, and an admin analytics dashboard.',
    tags: ['React.js', 'Tailwind CSS', 'Responsive Design'],
    color: '#f3a6b1',
    bg: 'from-[#2a1a1d] via-[#1a1415] to-[#121011]',
  },
]

function ProjectVisual({ project }) {
  return (
    <div className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-br ${project.bg}`}>
      {/* Decorative grid */}
      <div className="absolute inset-0 opacity-[0.25]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }} />
      {/* Glow */}
      <div className="absolute -top-10 -right-10 h-56 w-56 rounded-full blur-3xl" style={{ backgroundColor: project.color, opacity: 0.18 }} />
      <div className="absolute bottom-0 left-10 h-40 w-40 rounded-full blur-3xl" style={{ backgroundColor: project.color, opacity: 0.1 }} />

      {/* Faux UI composition */}
      <div className="absolute inset-6 md:inset-8 flex flex-col">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <span className="text-[10px] tracking-[0.25em] uppercase text-white/30 font-medium">{project.category.split(' ')[0]}</span>
        </div>

        <div className="flex-1 flex items-end">
          <div className="w-full">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] tracking-[0.3em] uppercase text-white/35 mb-3">Featured project</p>
                <h3 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-white/90 leading-none">
                  {project.name.split(' ')[0]}
                  <span className="block" style={{ color: project.color }}>{project.name.split(' ').slice(1).join(' ')}</span>
                </h3>
              </div>
              <div className="hidden sm:block shrink-0 h-20 w-20 md:h-28 md:w-28 rounded-full border border-white/10 relative">
                <div className="absolute inset-3 rounded-full border border-white/10" />
                <div className="absolute top-1/2 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ backgroundColor: project.color }} />
                <div className="absolute top-1/2 left-0 right-0 h-px bg-white/10" />
                <div className="absolute top-0 bottom-0 left-1/2 w-px bg-white/10" />
              </div>
            </div>
            <div className="mt-6 flex gap-2">
              <div className="h-1.5 rounded-full" style={{ backgroundColor: project.color, width: '38%' }} />
              <div className="h-1.5 rounded-full bg-white/10 w-[22%]" />
              <div className="h-1.5 rounded-full bg-white/10 w-[14%]" />
            </div>
          </div>
        </div>
      </div>

      {/* Corner index */}
      <div className="absolute top-5 right-6 md:top-7 md:right-8 font-display text-sm text-white/25 tracking-widest">
        {project.index}
      </div>
    </div>
  )
}

export default function Work() {
  return (
    <section id="work" className="relative py-28 md:py-36 lg:py-40">
      <div className="container-shell">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14 md:mb-20">
          <div>
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="inline-block h-px w-8 bg-accent" />
              <span className="text-[12px] tracking-[0.28em] uppercase text-text-muted">Selected work</span>
            </div>
            <h2 className="display-title text-[clamp(2rem,5vw,3.8rem)] font-semibold text-text">
              Projects built with
              <span className="block text-text-muted">purpose & precision.</span>
            </h2>
          </div>
          <p className="max-w-[380px] text-[15px] leading-[1.8] text-text-muted md:pb-2">
            A collection of real projects and hands-on experience where I turned ideas into functional, user-friendly systems.
          </p>
        </div>

        <div className="space-y-14 md:space-y-20">
          {projects.map((project, i) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
            >
              <div className={i % 2 === 1 ? 'lg:col-span-7 lg:order-2' : 'lg:col-span-7'}>
                {project.links?.[0] ? (
                  <a href={project.links[0].url} target="_blank" rel="noreferrer noopener" className="block" aria-label={`Visit ${project.name}`}>
                    <ProjectVisual project={project} />
                  </a>
                ) : (
                  <ProjectVisual project={project} />
                )}
              </div>
              <div className={i % 2 === 1 ? 'lg:col-span-5 lg:order-1' : 'lg:col-span-5'}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-display text-sm text-accent">{project.index}</span>
                  <span className="h-px w-6 bg-border-light" />
                  <span className="text-[11px] tracking-[0.2em] uppercase text-text-dim">{project.category}</span>
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-text mb-4">
                  {project.name}
                </h3>
                <p className="text-[15px] leading-[1.8] text-text-muted mb-6 max-w-[420px]">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-7">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full border border-border bg-bg-elevated/60 px-3 py-1 text-[11px] tracking-wide text-text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  {project.links?.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group inline-flex items-center gap-2 text-sm font-medium text-accent hover:opacity-80 transition-colors"
                    >
                      <span className="border-b border-accent/40 group-hover:border-accent transition-colors pb-0.5">Visit {link.label}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  ))}
                  <a
                    href="#contact"
                    onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                    className="group inline-flex items-center gap-2 text-sm font-medium text-text hover:text-accent transition-colors"
                  >
                    <span className="border-b border-border-light group-hover:border-accent transition-colors pb-0.5">Discuss a similar project</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>

                <ProjectRating projectSlug={project.slug} projectName={project.name} />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
