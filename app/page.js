'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { ArrowRight, ExternalLink, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react'
import { Reveal, RevealItem } from '@/components/site/reveal'
import { products, competencies, certifications, stats } from '@/lib/site-data'

const accentMap = {
  blue: 'text-blue-500 border-blue-500/30 dark:text-blue-400',
  emerald: 'text-emerald-500 border-emerald-500/30 dark:text-emerald-400',
  sky: 'text-sky-500 border-sky-500/30 dark:text-sky-400',
}

const Hero = () => (
  <section className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
    <div className="absolute inset-0 -z-10">
      <img
        src="https://images.pexels.com/photos/17489163/pexels-photo-17489163.jpeg"
        alt="Enterprise IT solutions data center and cloud infrastructure powering Nexplan IT LLC"
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-950/90 to-slate-950" />
      <div className="absolute inset-0 grid-bg opacity-60" />
    </div>

    <div className="container">
      <motion.div
        className="mx-auto max-w-4xl text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-4 py-1.5 text-xs font-medium text-slate-300 backdrop-blur">
          <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
          Global Enterprise IT Software &amp; AI-Driven Program Governance
        </span>
        <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl">
          Enterprise IT Infrastructure &amp; AI Governance,{' '}
          <span className="gradient-text">Synchronized.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
          Nexplan IT LLC bridges rigid PMP compliance with high-velocity cloud deployments. We deliver enterprise IT solutions, B2B software consulting, and corporate software engineering that keep your infrastructure secure, compliant, and always available.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-emerald-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:brightness-110 hover:shadow-emerald-500/30"
          >
            Explore Enterprise Solutions <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="https://nexplan.io"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/60 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all hover:border-slate-500 hover:bg-slate-800"
          >
            Launch NexPlan App <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </motion.div>

      <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-800 bg-slate-800 md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            className="bg-slate-950/80 px-4 py-7 text-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
          >
            <div className="text-2xl font-bold text-white md:text-3xl">{s.value}</div>
            <div className="mt-1 text-xs text-slate-400">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
)

const Competencies = () => (
  <section className="bg-white py-20 dark:bg-slate-950 md:py-24">
    <div className="container">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">
          Core Enterprise IT Competencies
        </h2>
        <p className="mt-4 text-slate-600 dark:text-slate-400">
          A full-stack IT service infrastructure vendor combining proven consulting practices with proprietary, AI-driven software products.
        </p>
      </Reveal>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {competencies.map((c, i) => (
          <RevealItem key={c.title} index={i}>
            <article className="group h-full rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/50 dark:hover:bg-slate-900">
              <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-emerald-500/20 text-blue-500 transition-colors group-hover:text-emerald-500 dark:text-blue-400 dark:group-hover:text-emerald-400">
                <c.icon className="h-6 w-6" />
              </span>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{c.desc}</p>
            </article>
          </RevealItem>
        ))}
      </div>
    </div>
  </section>
)

const ProductSuite = () => (
  <section className="relative border-y border-slate-200 bg-slate-50 py-20 dark:border-slate-800 dark:bg-slate-900/30 md:py-24">
    <div className="container">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">
          The Integrated Product Suite
        </h2>
        <p className="mt-4 text-slate-600 dark:text-slate-400">
          Three proprietary platforms engineered for enterprise project management lifecycle automation, network compliance, and multi-cloud disaster recovery.
        </p>
      </Reveal>

      <Tabs defaultValue="nexplan" className="mt-12">
        <TabsList className="mx-auto flex h-auto w-full max-w-2xl flex-wrap justify-center gap-2 rounded-xl border border-slate-200 bg-white p-1.5 dark:border-slate-800 dark:bg-slate-950/60">
          {products.map((p) => (
            <TabsTrigger
              key={p.id}
              value={p.id}
              className="flex-1 rounded-lg px-4 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-emerald-500 data-[state=active]:text-white"
            >
              {p.name}
            </TabsTrigger>
          ))}
        </TabsList>

        {products.map((p) => (
          <TabsContent key={p.id} value={p.id} className="mt-10">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <span className={`inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs font-medium dark:bg-slate-900/60 ${accentMap[p.accent]}`}>
                  <p.icon className="h-3.5 w-3.5" /> {p.flag}
                </span>
                <h3 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white md:text-3xl">{p.name}</h3>
                <p className="mt-1 text-base font-medium text-slate-700 dark:text-slate-300">{p.tagline}</p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{p.pitch}</p>

                <ul className="mt-6 space-y-3">
                  {p.features.slice(0, 3).map((f) => (
                    <li key={f.title} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                      <span className="text-sm text-slate-600 dark:text-slate-300">
                        <strong className="font-semibold text-slate-900 dark:text-white">{f.title}.</strong> {f.desc}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a href={p.appUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-emerald-500 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110">
                    Open App <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <Link href={`/products#${p.id}`} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-400 dark:border-slate-700 dark:text-white dark:hover:border-slate-500">
                    Learn More <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div className="relative">
                <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-2xl shadow-blue-500/10 dark:border-slate-800">
                  <img src={p.image} alt={p.imageAlt} className="h-72 w-full object-cover md:h-96" />
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.audiences.map((a) => (
                    <span key={a} className="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300">
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  </section>
)

const TrustBadges = () => (
  <section className="bg-white py-20 dark:bg-slate-950 md:py-24">
    <div className="container">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">
          Enterprise-Grade Trust &amp; Compliance
        </h2>
        <p className="mt-4 text-slate-600 dark:text-slate-400">
          Security and governance are built into every layer. Our enterprise IT solutions are aligned to the certifications your auditors expect.
        </p>
      </Reveal>
      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {certifications.map((cert, i) => (
          <RevealItem key={cert} index={i}>
            <div className="flex h-full flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-6 text-center transition-colors hover:border-emerald-500/40 dark:border-slate-800 dark:bg-slate-900/40">
              <ShieldCheck className="h-6 w-6 text-emerald-500" />
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{cert}</span>
            </div>
          </RevealItem>
        ))}
      </div>
    </div>
  </section>
)

const CTA = () => (
  <section className="relative overflow-hidden border-t border-slate-200 py-20 dark:border-slate-800 md:py-28">
    <div className="absolute inset-0 -z-10">
      <img
        src="https://images.unsplash.com/photo-1597733336794-12d05021d510"
        alt="Abstract enterprise digital network representing secure cloud infrastructure"
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950" />
    </div>
    <div className="container text-center">
      <Reveal>
        <h2 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-white md:text-4xl">
          Ready to synchronize governance with cloud velocity?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-300">
          Partner with a corporate software engineering firm trusted by CIOs, CTOs, and PMOs to deliver resilient, compliant, AI-driven IT infrastructure.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-emerald-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:brightness-110">
            Contact Our Team <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/services" className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/60 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:border-slate-500">
            View Enterprise Services
          </Link>
        </div>
      </Reveal>
    </div>
  </section>
)

function App() {
  return (
    <div className="bg-white dark:bg-slate-950">
      <Hero />
      <Competencies />
      <ProductSuite />
      <TrustBadges />
      <CTA />
    </div>
  )
}

export default App
