import { useState } from 'react'
import { Mail, Send } from 'lucide-react'
import Heading from '../components/Heading'
import Reveal from '../components/Reveal'
import Magnetic from '../components/Magnetic'
import { GithubIcon, LinkedinIcon } from '../components/Icons'
import { profile } from '../data/portfolio'
type Status = 'idle' | 'sending' | 'sent' | 'error' | 'mailto'
const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined
const field = 'w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none transition-colors placeholder:text-zinc-600 focus:border-blue-400/60'
export default function Contact() {
  const [status, setStatus] = useState<Status>('idle'), [errs, setErrs] = useState<Record<string, string>>({})
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget, d = Object.fromEntries(new FormData(form)) as Record<string, string>
    if (d.company) return // honeypot: real visitors never fill this hidden field
    const er: Record<string, string> = {}
    if (d.name.trim().length < 2) er.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) er.email = 'Enter a valid email address.'
    if (d.subject.trim().length < 3) er.subject = 'Add a short subject.'
    if (d.message.trim().length < 10) er.message = 'Write at least 10 characters.'
    setErrs(er); if (Object.keys(er).length) return
    if (!endpoint) { window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.message + '\n\n' + d.name + ' <' + d.email + '>')}`; setStatus('mailto'); return }
    setStatus('sending')
    try { const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name: d.name, email: d.email, subject: d.subject, message: d.message }) }); if (!r.ok) throw new Error(String(r.status)); setStatus('sent'); form.reset() } catch { setStatus('error') }
  }
  const links = [{ href: 'mailto:' + profile.email, label: profile.email, icon: <Mail size={18} /> }, { href: profile.github, label: 'GitHub', icon: <GithubIcon /> }, { href: profile.linkedin, label: 'LinkedIn', icon: <LinkedinIcon /> }]
  return (
    <section id="contact" className="sec">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 mx-auto h-72 max-w-xl rounded-full bg-violet-600/10 blur-3xl" aria-hidden />
      <Heading eyebrow="Contact" title="Let's build something together." />
      <div className="grid gap-10 md:grid-cols-2">
        <Reveal className="space-y-3">
          {links.map(l => <a key={l.label} href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="glass flex items-center gap-3 rounded-2xl px-5 py-4 transition-colors hover:bg-white/[0.07]">{l.icon}<span className="break-all text-sm">{l.label}</span></a>)}
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="glass space-y-3 rounded-3xl p-6">
            <label className="sr-only" htmlFor="name">Your name</label><input id="name" name="name" placeholder="Your name" aria-invalid={!!errs.name} className={field} />{errs.name && <p className="text-xs text-rose-400">{errs.name}</p>}
            <label className="sr-only" htmlFor="email">Your email</label><input id="email" name="email" type="email" placeholder="Your email" aria-invalid={!!errs.email} className={field} />{errs.email && <p className="text-xs text-rose-400">{errs.email}</p>}
            <label className="sr-only" htmlFor="subject">Subject</label><input id="subject" name="subject" placeholder="Subject" aria-invalid={!!errs.subject} className={field} />{errs.subject && <p className="text-xs text-rose-400">{errs.subject}</p>}
            <label className="sr-only" htmlFor="message">Message</label><textarea id="message" name="message" rows={4} placeholder="Message" aria-invalid={!!errs.message} className={field} />{errs.message && <p className="text-xs text-rose-400">{errs.message}</p>}
            <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <div className="flex flex-wrap items-center gap-4">
              <Magnetic><button type="submit" disabled={status === 'sending'} className="btn btn-primary disabled:opacity-60">{status === 'sending' ? 'Sending…' : 'Send message'} <Send size={15} /></button></Magnetic>
              <p role="status" className="text-xs text-zinc-400">
                {status === 'sent' && 'Message sent.'}{status === 'error' && 'Could not send. Try again or email me directly.'}{status === 'mailto' && 'Opening your email app.'}
                {status === 'idle' && (endpoint ? '' : 'No form service configured: this opens your email app. See README.')}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
      <p className="mt-24 text-center text-xs text-zinc-600">© {new Date().getFullYear()} Shubham Aghera</p>
    </section>)
}
