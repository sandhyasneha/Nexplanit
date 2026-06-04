'use client'

import { useState } from 'react'
import { Send, CheckCircle2, Loader2, Mail, MapPin, Building2 } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { contactInfo } from '@/lib/site-data'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [error, setError] = useState('')

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok || !data.ok) {
        setError(data.error || 'Something went wrong. Please try again.')
        setStatus('error')
        return
      }
      setStatus('success')
      setForm({ name: '', email: '', company: '', message: '' })
    } catch (err) {
      setError('Unable to send your request right now. Please try again later.')
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-50 p-10 text-center dark:bg-emerald-500/10">
        <CheckCircle2 className="h-12 w-12 text-emerald-500" />
        <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">Request received</h3>
        <p className="mt-2 max-w-sm text-sm text-slate-600 dark:text-slate-300">
          Thank you for reaching out to Nexplan IT LLC. Our enterprise solutions team will respond to your request at {contactInfo.email} shortly.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setStatus('idle')}>
          Send another request
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50 md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" required value={form.name} onChange={update('name')} placeholder="Jane Doe" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Work email</Label>
          <Input id="email" type="email" required value={form.email} onChange={update('email')} placeholder="jane@company.com" />
        </div>
      </div>
      <div className="mt-5 space-y-2">
        <Label htmlFor="company">Company</Label>
        <Input id="company" value={form.company} onChange={update('company')} placeholder="Acme Enterprises" />
      </div>
      <div className="mt-5 space-y-2">
        <Label htmlFor="message">How can we help?</Label>
        <Textarea id="message" required rows={5} value={form.message} onChange={update('message')} placeholder="Tell us about your enterprise IT, cloud, or governance needs..." />
      </div>

      {status === 'error' && (
        <p className="mt-4 text-sm text-red-500" role="alert">{error}</p>
      )}

      <Button type="submit" disabled={status === 'loading'} className="mt-6 w-full gap-2 bg-gradient-to-r from-blue-600 to-emerald-500 text-white hover:brightness-110 sm:w-auto">
        {status === 'loading' ? (
          <><Loader2 className="h-4 w-4 animate-spin" /> Sending...</>
        ) : (
          <><Send className="h-4 w-4" /> Send Request</>
        )}
      </Button>

      <div className="mt-8 grid gap-4 border-t border-slate-200 pt-6 text-sm dark:border-slate-800 sm:grid-cols-3">
        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
          <Mail className="h-4 w-4 text-emerald-500" /> {contactInfo.email}
        </div>
        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
          <Building2 className="h-4 w-4 text-emerald-500" /> {contactInfo.company}
        </div>
        <div className="flex items-start gap-2 text-slate-600 dark:text-slate-400">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
          <span>{contactInfo.addressLines.join(', ')}</span>
        </div>
      </div>
    </form>
  )
}
