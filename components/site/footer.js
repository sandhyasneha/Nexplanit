import Link from 'next/link'
import Image from 'next/image'
import { ExternalLink, Mail, MapPin } from 'lucide-react'
import { products, navLinks, contactInfo } from '@/lib/site-data'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <div className="container grid gap-10 py-14 md:grid-cols-5">
        <div className="md:col-span-2">
          <span className="inline-flex items-center rounded-md bg-white px-2.5 py-1.5 ring-1 ring-slate-200 dark:ring-slate-700">
            <Image
              src="/nexplanit-logo.png"
              alt="Nexplan IT LLC integrated enterprise IT solutions logo"
              width={170}
              height={93}
              className="h-9 w-auto"
            />
          </span>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            A global enterprise IT solutions and corporate software engineering firm delivering cloud infrastructure, network compliance, and AI-driven program governance.
          </p>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a href={`mailto:${contactInfo.email}`} className="inline-flex items-center gap-2 text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-white">
                <Mail className="h-4 w-4 text-emerald-500" /> {contactInfo.email}
              </a>
            </li>
            <li className="flex items-start gap-2 text-slate-600 dark:text-slate-400">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <span>
                {contactInfo.addressLines.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200">Company</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200">Products</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {products.map((p) => (
              <li key={p.id}>
                <Link href={`/products#${p.id}`} className="text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-white">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200">Resources</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href="https://nexplan.io" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-white">
                NexPlan App <ExternalLink className="h-3 w-3" />
              </a>
            </li>
            <li>
              <a href="https://docs.nexplan.io" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-white">
                docs.nexplan.io <ExternalLink className="h-3 w-3" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200 dark:border-slate-800">
        <div className="container py-6">
          <p className="text-center text-xs leading-relaxed text-slate-500">
            &copy; 2026 Nexplan IT LLC. All rights reserved. NexPlan, Network Drift, and Enterprise Cross-Cloud Replication are registered trademarks of Nexplan IT LLC. Technical infrastructure deployed via secure enterprise Vercel networks.
          </p>
        </div>
      </div>
    </footer>
  )
}
