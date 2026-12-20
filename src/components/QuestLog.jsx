import { useState } from 'react'
import { ChevronDown, ChevronUp, Monitor, ShieldCheck, Terminal, UserCheck } from 'lucide-react'

const badgeColors = {
  study: 'border-amber-400/40 bg-amber-500/15 text-amber-300',
  dev: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-300',
  ops: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300',
}

export default function QuestLog({ section }) {
  const [filter, setFilter] = useState('all')
  const [expandedId, setExpandedId] = useState('05') // expand the full-stack AI quest by default

  const filters = [
    { id: 'all', label: section.filterAll },
    { id: 'dev', label: section.filterDev },
    { id: 'ops', label: section.filterOps },
    { id: 'study', label: section.filterStudy },
  ]

  const filtered =
    filter === 'all' ? section.quests : section.quests.filter((q) => q.category === filter)

  return (
    <section id="quests" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400">
            {section.tag}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
            {section.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">{section.subtitle}</p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`hud-cut-sm cursor-pointer border px-3 py-1.5 font-mono text-xs font-semibold tracking-wider transition-all ${
                filter === f.id
                  ? 'border-cyan-400 bg-cyan-400/20 text-cyan-200'
                  : 'border-slate-700/80 bg-slate-900/50 text-slate-400 hover:border-slate-500 hover:text-slate-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Quest Cards */}
      <div className="space-y-4">
        {filtered.map((q) => {
          const isOpen = expandedId === q.id
          return (
            <article
              key={q.id}
              className={`hud-cut hud-panel transition-all duration-200 ${
                isOpen
                  ? 'border-cyan-400/45 shadow-lg shadow-cyan-500/10'
                  : 'hover:border-slate-600/80'
              }`}
            >
              <button
                onClick={() => setExpandedId(isOpen ? null : q.id)}
                className="flex w-full cursor-pointer flex-col gap-3 p-5 text-left sm:flex-row sm:items-center sm:justify-between sm:p-6"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                    <span className="text-slate-500">#{q.id}</span>
                    <span
                      className={`rounded-sm border px-2 py-0.5 font-semibold tracking-wider ${
                        badgeColors[q.category] || badgeColors.dev
                      }`}
                    >
                      {q.badge}
                    </span>
                    <span className="text-slate-400">{q.period}</span>
                    <span className="text-slate-600">•</span>
                    <span className="text-cyan-300/90">{q.org}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white sm:text-xl">{q.title}</h3>
                  <p className="max-w-3xl text-sm text-slate-400">{q.summary}</p>
                </div>

                <div className="flex shrink-0 items-center gap-3 self-end sm:self-center">
                  <span className="hidden rounded-sm border border-slate-700/80 bg-slate-900/60 px-2.5 py-1 font-mono text-[11px] text-slate-300 lg:inline">
                    {q.industry}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-slate-700 bg-slate-900/70 text-cyan-300">
                    {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </span>
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-slate-800/90 bg-slate-950/40 px-5 pb-6 pt-5 sm:px-6">
                  <div className="mb-4 grid gap-3 sm:grid-cols-2">
                    <div className="flex items-center gap-2.5 rounded-sm border border-slate-800 bg-slate-900/50 px-3 py-2">
                      <Monitor className="h-4 w-4 shrink-0 text-cyan-400" />
                      <div className="font-mono text-xs">
                        <span className="text-slate-500">{section.osLabel}: </span>
                        <span className="text-slate-200">{q.os}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5 rounded-sm border border-slate-800 bg-slate-900/50 px-3 py-2">
                      <UserCheck className="h-4 w-4 shrink-0 text-emerald-400" />
                      <div className="font-mono text-xs">
                        <span className="text-slate-500">{section.roleLabel}: </span>
                        <span className="text-slate-200">{q.role}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-5">
                    <div className="mb-2 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-widest text-slate-400">
                      <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                      {section.tasksLabel}
                    </div>
                    <ul className="space-y-2 text-sm text-slate-300">
                      {q.tasks.map((task, idx) => (
                        <li key={idx} className="flex gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                          <span className="leading-relaxed">{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-widest text-slate-400">
                      <ShieldCheck className="h-3.5 w-3.5 text-amber-400" />
                      {section.stackLabel}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {q.stack.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-sm border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] text-cyan-200"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}
