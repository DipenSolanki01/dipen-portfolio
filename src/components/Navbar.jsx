import { Globe, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navbar({ t, lang, onToggleLang, overdrive, onSecretTap }) {
  const [open, setOpen] = useState(false)

  const links = [
    { href: '#spawn', label: t.nav.spawn },
    { href: '#stats', label: t.nav.stats },
    { href: '#quests', label: t.nav.quests },
    { href: '#loadout', label: t.nav.loadout },
    { href: '#certs', label: t.nav.certs },
    { href: '#origin', label: t.nav.origin },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-cyan-500/15 bg-[#070b14]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Player Tag */}
        <a href="#spawn" className="group flex items-center gap-3">
          <span className="hud-cut-sm flex h-9 w-9 items-center justify-center bg-gradient-to-br from-cyan-400 to-sky-600 font-mono text-xs font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition-transform group-hover:scale-105">
            S
          </span>
          <div className="leading-tight">
            <div className="flex items-center gap-2 font-mono text-sm font-bold tracking-wider text-white">
              <span>Dipen</span>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  onSecretTap?.()
                }}
                title={overdrive ? 'OVERDRIVE ACTIVE' : 'LV.01'}
                className={`cursor-pointer rounded-sm border px-1.5 py-0.5 text-[10px] font-semibold transition-all active:scale-90 ${
                  overdrive
                    ? 'border-amber-400/70 bg-amber-500/25 text-amber-200 shadow-sm shadow-amber-400/40'
                    : 'border-[#ff4655]/40 bg-[#ff4655]/20 text-[#ff6b77] hover:border-[#ff4655]/80'
                }`}
              >
                {overdrive ? 'LV.99' : 'LV.01'}
              </button>
            </div>
            <div className="font-mono text-[10px] tracking-widest text-slate-400">
              {t.meta.server}
            </div>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-sm px-3 py-1.5 font-mono text-xs font-medium tracking-wider text-slate-300 transition-colors hover:bg-cyan-400/10 hover:text-cyan-300"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleLang}
            className="hud-cut-sm flex items-center gap-1.5 border border-cyan-400/40 bg-cyan-400/10 px-3 py-1.5 font-mono text-xs font-semibold tracking-wider text-cyan-200 transition-all hover:border-cyan-300 hover:bg-cyan-400/20 cursor-pointer"
            aria-label="Toggle language"
          >
            <Globe className="h-3.5 w-3.5 text-cyan-300" />
            <span>{t.meta.langToggle}</span>
          </button>

          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-sm border border-slate-700 text-slate-200 md:hidden cursor-pointer"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="border-t border-slate-800 bg-[#070b14]/95 px-4 py-3 md:hidden">
          <div className="grid grid-cols-2 gap-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-sm border border-slate-800/80 bg-slate-900/50 px-3 py-2 font-mono text-xs text-slate-200 hover:border-cyan-400/40 hover:text-cyan-300"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
