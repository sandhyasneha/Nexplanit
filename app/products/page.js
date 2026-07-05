import Link from 'next/link'
import {
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  FileText,
  ArrowRightLeft,
  DraftingCompass,
  Code2,
  ScanSearch,
  Wallet,
  Sprout,
  LineChart,
  ShieldCheck,
  PackageCheck,
  MailCheck,
  FlaskConical,
  TrendingUp,
  Zap,
  Cpu,
  Cloud,
} from 'lucide-react'
import { Reveal, RevealItem } from '@/components/site/reveal'
import { products } from '@/lib/site-data'

export const metadata = {
  title: 'Products | NexPlan Agile PMP Platform & ArchForm Infrastructure Engineering',
  description:
    'Explore Nexplan IT LLC products: NexPlan, the PMP compliant Kanban board for enterprise project management lifecycle automation, and ArchForm, autonomous multi-agent infrastructure engineering that generates verified multi-cloud Terraform Infrastructure-as-Code across AWS, Azure and GCP.',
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

const nexplan = products.find((p) => p.id === 'nexplan')
const archform = products.find((p) => p.id === 'archform')

const archAgents = [
  { icon: DraftingCompass, name: 'The Architect', desc: 'Analyzes your text prompt to design a highly scalable, multi-cloud structural blueprint.' },
  { icon: Code2, name: 'The Engineer', desc: 'Instantly compiles the layout into clean, industry-standard Infrastructure-as-Code (Terraform).' },
  { icon: ScanSearch, name: 'The Auditor', desc: 'Automatically scans code for compliance anomalies (SOC2, GDPR, HIPAA) before it deploys.' },
  { icon: Wallet, name: 'The FinOps Governor', desc: 'Pulls live cloud vendor pricing APIs to match your architecture against your target monthly budget.' },
]

const archHighlights = [
  { icon: Sprout, title: 'Greenfield Blueprinting', desc: 'Kickstart pristine, zero-overhead cloud spaces perfectly matched to modern backend configurations.' },
  { icon: LineChart, title: 'Predictive Spend Modeling', desc: 'View real-time side-by-side cost projections across AWS, Azure, and GCP before provisioning a single server.' },
  { icon: ShieldCheck, title: 'Automated Guardrails', desc: 'Isolate single points of failure and eliminate wildcard network permissions dynamically during compilation.' },
  { icon: PackageCheck, title: 'Seamless Code Handoff', desc: 'Instantly export pristine ZIP asset packages or push directly to your secure corporate GitHub repository.' },
]

const archSecurity = [
  { icon: MailCheck, title: 'No Shared Public Domains', desc: 'Registration strictly requires validated enterprise email domains to keep environments secure.' },
  { icon: FlaskConical, title: 'Isolated Environment Testing', desc: 'Simulate failover operations and network routing changes inside a safe visual sandbox.' },
  { icon: TrendingUp, title: 'Pro DevOps Tier Scaling', desc: 'Expand seamlessly from an evaluation workspace into automated, multi-cloud continuous deployment infrastructure.' },
]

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

const NexPlanSection = () => (
  <section id="nexplan" className="scroll-mt-20 py-16">
    <div className="container">
      <Reveal>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-blue-500 dark:border-slate-700 dark:bg-slate-900/60 dark:text-blue-400">
              <nexplan.icon className="h-3.5 w-3.5" /> {nexplan.flag}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">{nexplan.name}</h2>
            <p className="mt-2 text-lg font-medium text-slate-700 dark:text-slate-300">{nexplan.tagline}</p>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">{nexplan.pitch}</p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {nexplan.features.map((f) => (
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
              <a href={nexplan.appUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-emerald-500 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110">
                Launch App <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a href={nexplan.docsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-400 dark:border-slate-700 dark:text-white dark:hover:border-slate-500">
                View Docs <FileText className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div>
            <PmpKanbanMockup />
            <div className="mt-4 flex flex-wrap gap-2">
              {nexplan.audiences.map((a) => (
                <span key={a} className="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300">{a}</span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
)

const ArchFormSection = () => (
  <section id="archform" className="scroll-mt-20 border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/30">
    {/* Hero header & value proposition */}
    <div className="py-16 md:py-20">
      <div className="container">
        <Reveal>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-white px-3 py-1 text-xs font-medium text-emerald-500 dark:bg-slate-900/60 dark:text-emerald-400">
                <archform.icon className="h-3.5 w-3.5" /> {archform.flag}
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">
                Meet ArchForm &mdash; Autonomous Multi-Agent Infrastructure Engineering
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                Stop spending weeks manually writing cloud scripts. Turn your architectural requirements into verified, production-ready, multi-cloud deployments in less than 3 minutes.
              </p>
              <div className="mt-7">
                <a
                  href="https://arch.nexplan.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-emerald-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all hover:brightness-110"
                >
                  Try the Greenfield Engine at arch.nexplan.io <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {[
                  { icon: Zap, label: 'Under 3 minutes to deploy' },
                  { icon: Cpu, label: '4 autonomous AI agents' },
                  { icon: Cloud, label: 'AWS · Azure · GCP' },
                ].map((chip) => (
                  <span key={chip.label} className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-300">
                    <chip.icon className="h-3.5 w-3.5 text-emerald-500" /> {chip.label}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-2xl shadow-emerald-500/10 dark:border-slate-800">
                <img src={archform.image} alt={archform.imageAlt} className="h-80 w-full object-cover" />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {archform.audiences.map((a) => (
                  <span key={a} className="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300">{a}</span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>

    {/* How it works - 4 agent pipeline */}
    <div className="border-t border-slate-200 py-16 dark:border-slate-800">
      <div className="container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white md:text-3xl">
            How It Works &mdash; The 4-Agent Pipeline
          </h3>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Four specialized, autonomous AI agents unified into a single continuous pipeline that handles your entire DevOps lifecycle.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {archAgents.map((agent, i) => (
            <RevealItem key={agent.name} index={i}>
              <article className="group relative h-full rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-lg dark:border-slate-800 dark:bg-slate-950/50">
                <span className="absolute right-5 top-5 text-2xl font-bold text-slate-200 dark:text-slate-800">0{i + 1}</span>
                <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-emerald-500/20 text-emerald-500 dark:text-emerald-400">
                  <agent.icon className="h-6 w-6" />
                </span>
                <h4 className="text-lg font-semibold text-slate-900 dark:text-white">{agent.name}</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{agent.desc}</p>
              </article>
            </RevealItem>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Compliance-checked against</span>
          {['SOC 2', 'GDPR', 'HIPAA'].map((c) => (
            <span key={c} className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-white px-3 py-1 text-xs font-semibold text-emerald-600 dark:bg-slate-950/60 dark:text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" /> {c}
            </span>
          ))}
        </div>
      </div>
    </div>

    {/* Feature highlights */}
    <div className="border-t border-slate-200 py-16 dark:border-slate-800">
      <div className="container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white md:text-3xl">
            Feature Highlights
          </h3>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Enterprise-grade multi-cloud Infrastructure-as-Code automation, cost governance, and secure code handoff.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {archHighlights.map((h, i) => (
            <RevealItem key={h.title} index={i}>
              <article className="flex h-full gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-blue-500/40 hover:shadow-lg dark:border-slate-800 dark:bg-slate-950/50">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-emerald-500/20 text-blue-500 dark:text-blue-400">
                  <h.icon className="h-5 w-5" />
                </span>
                <div>
                  <h4 className="text-base font-semibold text-slate-900 dark:text-white">{h.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{h.desc}</p>
                </div>
              </article>
            </RevealItem>
          ))}
        </div>
      </div>
    </div>

    {/* Enterprise-grade B2B security */}
    <div className="border-t border-slate-200 py-16 dark:border-slate-800">
      <div className="container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white md:text-3xl">
            Enterprise-Grade B2B Security
          </h3>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Built for engineering managers and CTOs who need secure, isolated, and scalable DevOps environments.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {archSecurity.map((s, i) => (
            <RevealItem key={s.title} index={i}>
              <article className="h-full rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:border-emerald-500/40 hover:shadow-lg dark:border-slate-800 dark:bg-slate-950/50">
                <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-emerald-500/20 text-emerald-500 dark:text-emerald-400">
                  <s.icon className="h-6 w-6" />
                </span>
                <h4 className="text-lg font-semibold text-slate-900 dark:text-white">{s.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{s.desc}</p>
              </article>
            </RevealItem>
          ))}
        </div>
        <div className="mt-12 text-center">
          <a
            href="https://arch.nexplan.io"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-emerald-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all hover:brightness-110"
          >
            Try the Greenfield Engine at arch.nexplan.io <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  </section>
)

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
            A deep dive into the mechanics of our proprietary enterprise platforms: NexPlan for PMP-compliant agile project governance, and ArchForm for autonomous multi-cloud infrastructure engineering.
          </p>
          <a
            href="https://arch.nexplan.io"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition-colors hover:text-emerald-500 dark:text-blue-400"
          >
            <FileText className="h-4 w-4" /> Read System Technical Architecture at arch.nexplan.io
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      <NexPlanSection />
      <ArchFormSection />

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
