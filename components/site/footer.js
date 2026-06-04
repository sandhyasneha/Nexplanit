import Link from 'next/link'
import { ShieldCheck, ExternalLink } from 'lucide-react'
import { products, navLinks } from '@/lib/site-data'

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="container grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-emerald-500">
              <ShieldCheck className="h-5 w-5 text-white" />
            </span>
            <span className="text-lg font-bold tracking-tight text-white">
              Nexplan<span className="text-blue-400"> IT</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
            A global enterprise IT solutions and corporate software engineering firm delivering cloud infrastructure, network compliance, and AI-driven program governance.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">Company</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-slate-400 transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">Products</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {products.map((p) => (
              <li key={p.id}>
                <Link href={`/products#${p.id}`} className="text-slate-400 transition-colors hover:text-white">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">Resources</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href="https://nexplan.io" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-white">
                NexPlan App <ExternalLink className="h-3 w-3" />
              </a>
            </li>
            <li>
              <a href="https://docs.nexplan.io" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-white">
                docs.nexplan.io <ExternalLink className="h-3 w-3" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="container py-6">
          <p className="text-center text-xs leading-relaxed text-slate-500">
            &copy; 2026 Nexplan IT LLC. All rights reserved. NexPlan, Network Drift, and Enterprise Cross-Cloud Replication are registered trademarks of Nexplan IT LLC. Technical infrastructure deployed via secure enterprise Vercel networks.
          </p>
        </div>
      </div>
    </footer>
  )
}
