import Link from 'next/link'
import { ArrowRight, ExternalLink, CheckCircle2, Building2, Users, Briefcase } from 'lucide-react'
import { Reveal, RevealItem } from '@/components/site/reveal'
import { services } from '@/lib/site-data'

export const metadata = {
  title: 'Services & Enterprise Solutions | SLA-Backed IT Consultancy',
  description:
    'Nexplan IT LLC enterprise services for CIOs, CTOs, and Corporate PMOs: SLA-backed IT consultancy, cloud optimization audits, network compliance, and custom software engineering from a trusted IT service infrastructure vendor.',
  alternates: { canonical: 'https://nexplanit.com/services' },
}

const personas = [
  { icon: Building2, title: 'For the CIO', desc: 'Governance, compliance, and predictable spend across the entire enterprise IT portfolio.' },
  { icon: Briefcase, title: 'For the CTO', desc: 'Modern, secure, cloud-native architecture that ships faster without sacrificing reliability.' },
  { icon: Users, title: 'For the PMO', desc: 'Enterprise project management lifecycle automation that keeps every program audit-ready.' },
]

export default function ServicesPage() {
  return (
    <div className="bg-white dark:bg-slate-950">
      <section className="relative overflow-hidden pt-32 pb-16">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.pexels.com/photos/7693706/pexels-photo-7693706.jpeg"
            alt="Corporate IT consulting team reviewing B2B software consulting analytics for enterprise solutions"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-950/90 to-slate-950" />
        </div>
        <div className="container max-w-3xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl">
            Services &amp; Enterprise Solutions
          </h1>
          <p className="mt-5 text-lg text-slate-300">
            Tailored engagements for CIOs, CTOs, and Corporate Project Management Offices. As a corporate software engineering firm and IT service infrastructure vendor, we deliver measurable, SLA-backed outcomes.
          </p>
        </div>
      </section>

      <section className="pb-6 pt-16">
        <div className="container grid gap-6 md:grid-cols-3">
          {personas.map((p, i) => (
            <RevealItem key={p.title} index={i}>
              <div className="h-full rounded-2xl border border-slate-200 bg-slate-50 p-7 dark:border-slate-800 dark:bg-slate-900/40">
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-emerald-500/20 text-blue-500 dark:text-blue-400">
                  <p.icon className="h-5 w-5" />
                </span>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{p.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{p.desc}</p>
              </div>
            </RevealItem>
          ))}
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <Reveal>
            <h2 className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">
              Enterprise IT Consulting Services
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {services.map((s, i) => (
              <RevealItem key={s.title} index={i}>
                <article className="group h-full rounded-2xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/50">
                  <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-emerald-500/20 text-emerald-500 dark:text-emerald-400">
                    <s.icon className="h-6 w-6" />
                  </span>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{s.desc}</p>
                  <ul className="mt-5 space-y-2">
                    {s.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" /> {pt}
                      </li>
                    ))}
                  </ul>
                </article>
              </RevealItem>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 py-20 dark:border-slate-800">
        <div className="container text-center">
          <Reveal>
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">
              Engineer resilient enterprise infrastructure with Nexplan IT LLC
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-600 dark:text-slate-300">
              From cloud architecture consulting and DevSecOps pipelines to AI-driven program governance, we are your end-to-end enterprise IT solutions partner.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-emerald-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:brightness-110">
                Request a Consultation <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="https://nexplan.io" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-7 py-3.5 text-sm font-semibold text-slate-900 transition-all hover:border-slate-400 dark:border-slate-700 dark:text-white dark:hover:border-slate-500">
                Launch NexPlan App <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
