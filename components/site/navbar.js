'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X, ExternalLink } from 'lucide-react'
import { navLinks } from '@/lib/site-data'
import { ThemeToggle } from './theme-toggle'

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span className="inline-flex items-center rounded-md bg-white px-2 py-1 ring-1 ring-slate-200 dark:ring-slate-700">
        <Image
          src="/nexplanit-logo.png"
          alt="Nexplan IT LLC - Integrated Enterprise IT Solutions logo"
          width={140}
          height={76}
          priority
          className="h-7 w-auto"
        />
      </span>
    </Link>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header className="fixed top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/80">
      <nav className="container flex h-16 items-center justify-between" aria-label="Primary">
        <Logo />

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => {
            const active = pathname === l.href
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`relative rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'text-slate-900 dark:text-white'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {l.label}
                {active && (
                  <span className="absolute inset-x-3 -bottom-px block h-0.5 rounded-full bg-gradient-to-r from-blue-500 to-emerald-500" />
                )}
              </Link>
            )
          })}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <a
            href="https://nexplan.io"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:shadow-emerald-500/30 hover:brightness-110"
          >
            Launch NexPlan App <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-700 dark:text-slate-200"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-slate-200 bg-white/95 px-6 pb-6 pt-2 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95 md:hidden">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="block rounded-md px-2 py-3 text-base font-medium text-slate-700 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white"
            >
              {l.label}
            </Link>
          ))}
          <a
            href="https://nexplan.io"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-emerald-500 px-4 py-3 text-sm font-semibold text-white"
          >
            Launch NexPlan App <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </header>
  )
}
