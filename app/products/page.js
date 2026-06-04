import Link from 'next/link'
import { ArrowRight, ExternalLink, CheckCircle2, FileText, ArrowRightLeft } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'
import { products } from '@/lib/site-data'

export const metadata = {
  title: 'Products | NexPlan, Network Drift & Cross-Cloud Replication',
  description:
    'Explore Nexplan IT LLC products: NexPlan PMP compliant Kanban board and AI automated program governance, Network Drift automated network drift detection, and the Enterprise Cross-Cloud Replication Platform for multi-cloud disaster recovery.',
  alternates: { canonical: 'https://nexplanit.com/products' },
}

const productsJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: products.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'SoftwareApplication',
      name: p.name,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, Cloud',
      description: p.pitch,
      url: p.appUrl,
      offers: { '@type': 'Offer', category: 'Enterprise' },
      publisher: { '@type': 'Organization', name: 'Nexplan IT LLC' },
    },
  })),
}

const accentText = { blue: 'text-blue-500 dark:text-blue-400', emerald: 'text-emerald-500 dark:text-emerald-400', sky: 'text-sky-500 dark:text-sky-400' }

const PmpKanbanMockup = () => {
  const lanes = [
    { title: 'Initiation', color: 'border-blue-500/40', tasks: ['Charter Approval', 'Stakeholder Map'] },
    { title: 'Planning', color: 'border-sky-500/40', tasks: ['WBS & Schedule', 'Risk Register'] },
    { title: 'Monitoring & Controlling', color: 'border-emerald-500/40', tasks: ['Sprint 14 Burndown', 'Change Control'] },
    { title: 'Closing', color: 'border-teal-500/40', tasks: ['Lessons Learned', 'Final Sign-off'] },
  ]
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/60">
      <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
        <ArrowRightLeft className="h-4 w-4 text-emerald-500" />
        PMP Matrix &rarr; Kanban Board Workflow
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {lanes.map((lane) => (
          <div key={lane.title} className={`rounded-xl border ${lane.color} bg-white p-3 dark:bg-slate-950/60`}>
            <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300">{lane.title}</div>
            <div className="space-y-2">
              {lane.tasks.map((t) => (
                <div key={t} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 shadow-sm transition-colors hover:border-emerald-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
                  {t}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function ProductsPage() {
  return (
    <div className="bg-white dark:bg-slate-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productsJsonLd) }} />
      <section className="relative pt-32 pb-14">
        <div className="absolute inset-0 -z-10 grid-bg opacity-60" />
        <div className="container max-w-3xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-5xl">
            Products Overview Directory
          </h1>
          <p className="mt-5 text-lg text-slate-600 dark:text-slate-300">
            A deep dive into the mechanics of three proprietary enterprise platforms for project governance, network compliance, and multi-cloud resilience.
          </p>
          <a
            href="https://docs.nexplan.io"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition-colors hover:text-emerald-500 dark:text-blue-400"
          >
            <FileText className="h-4 w-4" /> Read System Technical Architecture at docs.nexplan.io
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      {products.map((p, i) => (
        <section
          key={p.id}
          id={p.id}
          className={`scroll-mt-20 py-16 ${i % 2 === 1 ? 'border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/30' : ''}`}
        >
          <div className="container">
            <Reveal>
              <div className={`grid items-center gap-12 lg:grid-cols-2 ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                <div>
                  <span className={`inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium dark:border-slate-700 dark:bg-slate-900/60 ${accentText[p.accent]}`}>
                    <p.icon className="h-3.5 w-3.5" /> {p.flag}
                  </span>
                  <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">{p.name}</h2>
                  <p className="mt-2 text-lg font-medium text-slate-700 dark:text-slate-300">{p.tagline}</p>
                  <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">{p.pitch}</p>

                  <div className="mt-7 grid gap-4 sm:grid-cols-2">
                    {p.features.map((f) => (
                      <div key={f.title} className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/50">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{f.title}</h3>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{f.desc}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <a href={p.appUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-emerald-500 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110">
                      Launch App <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <a href={p.docsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-400 dark:border-slate-700 dark:text-white dark:hover:border-slate-500">
                      View Docs <FileText className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div>
                  {p.id === 'nexplan' ? (
                    <PmpKanbanMockup />
                  ) : (
                    <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-2xl shadow-blue-500/10 dark:border-slate-800">
                      <img src={p.image} alt={p.imageAlt} className="h-80 w-full object-cover" />
                    </div>
                  )}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.audiences.map((a) => (
                      <span key={a} className="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300">{a}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="py-20">
        <div className="container">
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center dark:border-slate-800 dark:bg-gradient-to-r dark:from-slate-900 dark:to-slate-900/40 md:flex-row md:text-left">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Need a tailored enterprise deployment?</h2>
              <p className="mt-2 text-slate-600 dark:text-slate-400">Our solution architects integrate these platforms into your existing IT estate.</p>
            </div>
            <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-emerald-500 px-6 py-3 text-sm font-semibold text-white transition-all hover:brightness-110">
              Contact Our Team <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
