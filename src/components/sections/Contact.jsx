import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, MapPin, Clock, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'

const contacts = [
  { label: 'Email', href: 'mailto:reyesjerald638@gmail.com', value: 'reyesjerald638@gmail.com' },
  { label: 'Phone', href: 'tel:09636829761', value: '09636829761' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || 'Website visitor'}`)
    const body = encodeURIComponent(`Hi Jerald,\n\n${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`)
    window.location.href = `mailto:reyesjerald638@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="relative py-28 md:py-36 lg:py-40 bg-bg-elevated/30 border-t border-border/50 overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-[-10%] left-[10%] h-[360px] w-[360px] rounded-full bg-accent/8 blur-[120px]" />
      </div>
      <div className="container-shell relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="inline-block h-px w-8 bg-accent" />
              <span className="text-[12px] tracking-[0.28em] uppercase text-text-muted">Contact</span>
            </div>
            <h2 className="display-title text-[clamp(2rem,5vw,3.8rem)] font-semibold text-text mb-6">
              Let&apos;s build
              <span className="block text-gradient">something useful.</span>
            </h2>
            <p className="text-[15px] leading-[1.9] text-text-muted max-w-[420px] mb-10">
              Got a project in mind, or looking for a developer to join your team? I&apos;m open to
              new opportunities and would love to hear from you.
            </p>

            <div className="space-y-5">
              <a href="mailto:reyesjerald638@gmail.com" className="group flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-bg-elevated text-accent">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-text-dim mb-1">Email</p>
                  <p className="text-[15px] text-text group-hover:text-accent transition-colors break-all">reyesjerald638@gmail.com</p>
                </div>
              </a>
              <a href="tel:09636829761" className="group flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-bg-elevated text-accent">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-text-dim mb-1">Phone</p>
                  <p className="text-[15px] text-text group-hover:text-accent transition-colors">09636829761</p>
                </div>
              </a>
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-bg-elevated text-accent">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-text-dim mb-1">Location</p>
                  <p className="text-[15px] text-text">Sta. Margarita, Samar, Philippines</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-bg-elevated text-accent">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-text-dim mb-1">Availability</p>
                  <p className="text-[15px] text-text flex items-center gap-2">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                    Open for opportunities
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-border/60">
              <p className="text-[11px] tracking-[0.22em] uppercase text-text-dim mb-4">Reach me</p>
              <div className="flex flex-wrap gap-3">
                {contacts.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-bg/60 px-4 py-2 text-[13px] text-text-muted hover:text-accent hover:border-accent/40 transition-all duration-200"
                  >
                    {s.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-border/60">
              <p className="text-[11px] tracking-[0.22em] uppercase text-text-dim mb-4">References</p>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-text">Zaldee Niño Tan</p>
                  <p className="text-[13px] text-text-dim">zn.tan@nwssu.edu.ph</p>
                </div>
                <div>
                  <p className="text-sm text-text">Clint Anthony Nueva</p>
                  <p className="text-[13px] text-text-dim">clintanthony.nueva@nwssu.edu.ph</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={onSubmit}
              className="rounded-3xl border border-border/70 bg-bg/60 p-6 md:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                <label className="block">
                  <span className="block text-[12px] tracking-wide text-text-muted mb-2">Your name</span>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    placeholder="John Doe"
                    required
                    className="w-full h-12 rounded-xl border border-border bg-bg-elevated/70 px-4 text-sm text-text placeholder:text-text-dim/70 outline-none transition-all focus:border-accent/60 focus:ring-2 focus:ring-accent/10"
                  />
                </label>
                <label className="block">
                  <span className="block text-[12px] tracking-wide text-text-muted mb-2">Email address</span>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={onChange}
                    placeholder="john@example.com"
                    required
                    className="w-full h-12 rounded-xl border border-border bg-bg-elevated/70 px-4 text-sm text-text placeholder:text-text-dim/70 outline-none transition-all focus:border-accent/60 focus:ring-2 focus:ring-accent/10"
                  />
                </label>
              </div>
              <label className="block mb-6">
                <span className="block text-[12px] tracking-wide text-text-muted mb-2">Tell me about your project</span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  placeholder="What are you building? What are your goals?"
                  required
                  rows={6}
                  className="w-full rounded-xl border border-border bg-bg-elevated/70 px-4 py-3.5 text-sm text-text placeholder:text-text-dim/70 outline-none transition-all focus:border-accent/60 focus:ring-2 focus:ring-accent/10 resize-y min-h-[140px]"
                />
              </label>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-[12px] text-text-dim max-w-[260px]">
                  This will open your mail app with the message ready to send.
                </p>
                <Button type="submit" size="lg" className="w-full sm:w-auto">
                  Send message <ArrowUpRight className="h-4 w-4" />
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
