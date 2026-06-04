'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ShieldCheck, ExternalLink } from 'lucide-react'
import { navLinks } from '@/lib/site-data'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="container flex h-16 items-center justify-between" aria-label="Primary">
        <Link href="/" className="group flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-emerald-500 shadow-lg shadow-blue-500/20">
            <ShieldCheck className="h-5 w-5 text-white" />
          </span>
          <span className="text-lg font-bold tracking-tight text-white">
            Nexplan<span className="text-blue-400"> IT</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => {
            const active = pathname === l.href
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                  active ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {l.label}
                {active && <span className="mt-1 block h-0.5 w-full rounded-full bg-gradient-to-r from-blue-400 to-emerald-400" />}
              </Link>
            )
          })}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="https://nexplan.io"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:shadow-emerald-500/30 hover:brightness-110"
          >
            Launch NexPlan App <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-200 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-800 bg-slate-950/95 px-6 pb-6 pt-2 backdrop-blur-xl md:hidden">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="block rounded-md px-2 py-3 text-base font-medium text-slate-200 hover:text-white"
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
