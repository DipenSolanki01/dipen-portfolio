import { useCallback, useRef, useState } from 'react'
import {
  ArrowUp,
  Award,
  Box,
  Code2,
  Cpu,
  Crosshair,
  GraduationCap,
  MapPin,
  Puzzle,
  Sparkles,
  Target,
  Wrench,
} from 'lucide-react'
import Navbar from './components/Navbar.jsx'
import HeroScene3D from './components/HeroScene3D.jsx'
import MiniCube3D from './components/MiniCube3D.jsx'
import QuestLog from './components/QuestLog.jsx'
import InteractiveSpaceBg from './components/InteractiveSpaceBg.jsx'
import EasterEggOverlay from './components/EasterEggOverlay.jsx'
import { RESUME } from './data/resumeData.js'

const barColorMap = {
  cyan: 'from-cyan-500 to-sky-300',
  emerald: 'from-emerald-500 to-teal-300',
  amber: 'from-amber-500 to-yellow-300',
  coral: 'from-[#ff4655] to-rose-300',
}

const rarityStyleMap = {
  LEGENDARY: 'border-amber-400/50 bg-amber-500/15 text-amber-300',
  EPIC: 'border-purple-400/50 bg-purple-500/15 text-purple-300',
  RARE: 'border-cyan-400/50 bg-cyan-500/15 text-cyan-300',
  COMMON: 'border-slate-500/50 bg-slate-500/15 text-slate-300',
}

function HobbyIcon({ icon }) {
  const cls = 'h-4 w-4 text-cyan-300'
  if (icon === 'code') return <Code2 className={cls} />
  if (icon === 'cpu') return <Cpu className={cls} />
  if (icon === 'puzzle') return <Puzzle className={cls} />
  if (icon === 'crosshair') return <Crosshair className="h-4 w-4 text-[#ff6b77]" />
  return <Box className="h-4 w-4 text-amber-300" />
}

export default function App() {
  const [lang, setLang] = useState('en')
  const [eggOpen, setEggOpen] = useState(false)
  const [overdrive, setOverdrive] = useState(false)
  const [triggerSource, setTriggerSource] = useState('clicks')
  const [tapCount, setTapCount] = useState(0)
  const tapTimerRef = useRef(null)
  const t = RESUME[lang]

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'jp' : 'en'))

  const unlockEgg = useCallback((source) => {
    setTriggerSource(source)
    setOverdrive(true)
    setEggOpen(true)
    setTapCount(0)
  }, [])

  const handleSecretTap = useCallback(() => {
    if (tapTimerRef.current) clearTimeout(tapTimerRef.current)
    setTapCount((prev) => {
      const next = prev + 1
      if (next >= 5) {
        unlockEgg('clicks')
        return 0
      }
      return next
    })
    tapTimerRef.current = setTimeout(() => setTapCount(0), 2200)
  }, [unlockEgg])

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#070b14] text-slate-100 bg-tactical-grid">
      {/* Interactive 3D Space Background with Spacecrafts & Warp Pulses */}
      <InteractiveSpaceBg />

      {/* Subtle ambient glow & scanlines */}
      <div className="pointer-events-none fixed inset-0 hud-scanlines z-0 opacity-45" />
      <div className="pointer-events-none fixed left-1/4 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="pointer-events-none fixed bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-[#ff4655]/8 blur-[120px]" />

      <div className="relative z-10">
        <Navbar
          t={t}
          lang={lang}
          onToggleLang={toggleLang}
          overdrive={overdrive}
          onSecretTap={handleSecretTap}
        />

        {/* HERO / SPAWN POINT */}
        <section
          id="spawn"
          className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:pt-16"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2">
                <span className="hud-cut-sm inline-flex items-center gap-2 border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  {t.meta.status}
                </span>
                <span className="font-mono text-[11px] tracking-widest text-slate-400">
                  {t.meta.sheetDate}
                </span>
              </div>

              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-cyan-400">
                {t.hero.kicker}
              </p>

              <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                <span className="block text-xl font-medium text-slate-300 sm:text-2xl">
                  {t.hero.titleTop}
                </span>
                <span className="mt-1 inline-flex items-center gap-4">
                  <span className="bg-gradient-to-r from-white via-cyan-200 to-sky-400 bg-clip-text text-transparent">
                    {t.hero.name}
                  </span>
                  <button
                    type="button"
                    onClick={handleSecretTap}
                    className={`hud-cut-sm cursor-pointer border px-3 py-1 font-mono text-base font-bold tracking-wider transition-all active:scale-95 sm:text-xl ${
                      overdrive
                        ? 'border-amber-400/70 bg-amber-500/20 text-amber-200 shadow-lg shadow-amber-500/25'
                        : 'border-[#ff4655]/50 bg-[#ff4655]/15 text-[#ff6b77] hover:border-[#ff4655]/80'
                    }`}
                  >
                    {overdrive ? 'LV.99' : t.hero.levelBadge}
                  </button>
                </span>
              </h1>
              {tapCount >= 2 && !overdrive && (
                <div className="mt-2 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-amber-300/90">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className={`h-1.5 w-3 rounded-[1px] transition-colors ${
                        i < tapCount ? 'bg-amber-400' : 'bg-slate-700'
                      }`}
                    />
                  ))}
                  <span className="ml-1">SIGNAL {tapCount}/5</span>
                </div>
              )}

              <div className="mt-3 inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{t.hero.rankTitle}</span>
              </div>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {t.hero.tagline}
              </p>

              {/* Career XP Bar */}
              <div className="hud-cut-sm hud-panel mt-6 max-w-md p-4">
                <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
                  <span className="font-semibold tracking-widest text-cyan-300">
                    {t.hero.xpLabel}
                  </span>
                  <span className="text-slate-300">{t.hero.xpValue}</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-sm bg-slate-800/90 p-0.5">
                  <div
                    className="xp-bar-fill h-full rounded-[1px] bg-gradient-to-r from-cyan-400 via-sky-400 to-amber-300"
                    style={{ width: '24%' }}
                  />
                </div>
                <p className="mt-2 font-mono text-[10px] tracking-wide text-slate-400">
                  {t.hero.xpNote}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#quests"
                  className="hud-cut-sm inline-flex items-center gap-2 bg-gradient-to-r from-cyan-400 to-sky-500 px-5 py-2.5 font-mono text-xs font-bold tracking-wider text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:brightness-110"
                >
                  {t.hero.primaryCta}
                </a>
                <a
                  href="#stats"
                  className="hud-cut-sm inline-flex items-center gap-2 border border-slate-600 bg-slate-900/70 px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-200"
                >
                  {t.hero.secondaryCta}
                </a>
              </div>
            </div>

            {/* Right Interactive 3D Viewport */}
            <div className="lg:col-span-6">
              <div className="hud-cut hud-panel hud-panel-glow overflow-hidden">
                <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-2 font-mono text-[10px] tracking-widest text-slate-400">
                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ff4655]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    <span className="ml-1">3D_VIEWPORT // STARTER_CORE.OBJ</span>
                  </span>
                  <span className="text-cyan-400">THREE.JS</span>
                </div>
                <HeroScene3D dragHint={t.hero.dragHint} boostedMsg={t.hero.boostedMsg} />
              </div>
            </div>
          </div>

          {/* Quick Facts Strip */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {t.quickFacts.map((fact) => (
              <div key={fact.label} className="hud-cut-sm hud-panel p-3.5">
                <div className="font-mono text-[10px] tracking-widest text-slate-400">
                  {fact.label}
                </div>
                <div className="mt-1 text-xs font-semibold text-slate-100 sm:text-[13px]">
                  {fact.value}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 01 // CHARACTER SHEET & STATS */}
        <section id="stats" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400">
            {t.statsSection.tag}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
            {t.statsSection.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
            {t.statsSection.subtitle}
          </p>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {/* Base Attribute Bars */}
            <div className="hud-cut hud-panel p-6 lg:col-span-7">
              <h3 className="mb-5 font-mono text-xs font-semibold tracking-[0.18em] text-slate-300">
                {t.statsSection.attributesTitle}
              </h3>
              <div className="space-y-5">
                {t.statsSection.attributes.map((attr) => (
                  <div key={attr.name}>
                    <div className="mb-1.5 flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-100">{attr.name}</span>
                      <span className="font-mono text-xs font-bold text-cyan-300">{attr.level}</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-sm bg-slate-800/90">
                      <div
                        className={`h-full rounded-sm bg-gradient-to-r ${
                          barColorMap[attr.color] || barColorMap.cyan
                        }`}
                        style={{ width: `${attr.pct}%` }}
                      />
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-slate-400">{attr.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Hobbies + Education + Mini 3D Artifact */}
            <div className="space-y-6 lg:col-span-5">
              <div className="hud-cut hud-panel p-6">
                <h3 className="mb-4 font-mono text-xs font-semibold tracking-[0.18em] text-slate-300">
                  {t.statsSection.hobbiesTitle}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {t.statsSection.hobbies.map((hobby) => (
                    <span
                      key={hobby.name}
                      className="hud-cut-sm inline-flex items-center gap-2 border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-200"
                    >
                      <HobbyIcon icon={hobby.icon} />
                      {hobby.name}
                    </span>
                  ))}
                </div>
                <div className="mt-4 overflow-hidden rounded-sm border border-slate-800/80 bg-slate-950/50">
                  <MiniCube3D />
                </div>
              </div>

              <div className="hud-cut hud-panel p-6">
                <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.18em] text-amber-300">
                  <GraduationCap className="h-4 w-4" />
                  {t.statsSection.educationTitle}
                </div>
                <h4 className="text-lg font-bold text-white">{t.statsSection.education.school}</h4>
                <p className="text-sm text-cyan-300">{t.statsSection.education.faculty}</p>
                <p className="mt-1 font-mono text-xs text-slate-400">
                  {t.statsSection.education.graduated}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-slate-300">
                  {t.statsSection.education.note}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 02 // QUEST LOG (EXPERIENCE) */}
        <QuestLog section={t.questsSection} />

        {/* 03 // LOADOUT (TECH STACK) */}
        <section id="loadout" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400">
            {t.loadoutSection.tag}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
            {t.loadoutSection.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
            {t.loadoutSection.subtitle}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {t.loadoutSection.groups.map((g) => (
              <div key={g.title} className="hud-cut hud-panel p-5 sm:p-6">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-white">
                    <Wrench className="h-4 w-4 text-cyan-400" />
                    {g.title}
                  </div>
                  <span className="rounded-sm border border-cyan-400/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-widest text-cyan-300">
                    {g.tier}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-sm border border-slate-700/80 bg-slate-900/75 px-3 py-1.5 font-mono text-xs text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 04 // CERTIFICATIONS & UPCOMING TARGETS */}
        <section id="certs" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400">
            {t.certsSection.tag}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
            {t.certsSection.title}
          </h2>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {/* Unlocked Certs */}
            <div className="lg:col-span-8">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-amber-300">
                <Award className="h-4 w-4" />
                {t.certsSection.unlockedTitle}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {t.certsSection.unlocked.map((cert) => (
                  <div
                    key={cert.name}
                    className="hud-cut-sm hud-panel flex flex-col justify-between p-4 transition-colors hover:border-cyan-400/40"
                  >
                    <div>
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span
                          className={`rounded-sm border px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest ${
                            rarityStyleMap[cert.rarity] || rarityStyleMap.COMMON
                          }`}
                        >
                          {cert.rarity}
                        </span>
                        <span className="font-mono text-[11px] text-slate-400">{cert.date}</span>
                      </div>
                      <h3 className="text-sm font-bold text-white">{cert.name}</h3>
                    </div>
                    <p className="mt-2 font-mono text-[11px] text-slate-400">{cert.issuer}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Certs */}
            <div className="lg:col-span-4">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-cyan-300">
                <Target className="h-4 w-4" />
                {t.certsSection.upcomingTitle}
              </div>
              <div className="space-y-4">
                {t.certsSection.upcoming.map((item) => (
                  <div key={item.name} className="hud-cut hud-panel p-5">
                    <div className="mb-2 flex items-center justify-between font-mono text-[10px]">
                      <span className="rounded-sm border border-[#ff4655]/40 bg-[#ff4655]/15 px-2 py-0.5 font-semibold tracking-widest text-[#ff8590]">
                        {item.status}
                      </span>
                      <span className="text-slate-400">{item.pct}%</span>
                    </div>
                    <h3 className="text-sm font-bold text-white">{item.name}</h3>
                    <p className="mt-1 font-mono text-[11px] text-slate-400">{item.target}</p>
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-sm bg-slate-800">
                      <div
                        className="h-full rounded-sm bg-gradient-to-r from-[#ff4655] to-amber-400"
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 05 // PLAYER LORE / GROWTH MINDSET */}
        <section id="origin" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-cyan-400">
            {t.originSection.tag}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
            {t.originSection.title}
          </h2>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {t.originSection.blocks.map((block, idx) => (
              <div key={block.heading} className="hud-cut hud-panel p-6">
                <div className="mb-3 font-mono text-xs font-bold text-cyan-400">
                  LOG // 0{idx + 1}
                </div>
                <h3 className="mb-2 text-base font-bold text-white">{block.heading}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{block.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-slate-800/80 bg-[#050810]/80 py-8">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-cyan-400" />
              <span>{t.originSection.footerNote}</span>
              <span
                className="group relative ml-1 inline-flex cursor-help items-center rounded-sm border border-slate-800 px-1.5 py-0.5 text-[10px] text-slate-600 transition-colors hover:border-amber-400/40 hover:text-amber-300"
                title={
                  lang === 'jp'
                    ? 'ヒント: LV.01 を5連タップ / ↑↑↓↓←→←→BA / 「ace」と入力'
                    : 'Hint: Click LV.01 ×5 / ↑↑↓↓←→←→BA / type "ace"'
                }
              >
                ?
              </span>
            </div>
            <a
              href="#spawn"
              className="hud-cut-sm inline-flex items-center gap-1.5 border border-slate-700 bg-slate-900/70 px-3 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              {t.originSection.cta}
            </a>
          </div>
        </footer>
      </div>

      {/* Secret Easter Egg Overlay */}
      <EasterEggOverlay
        lang={lang}
        open={eggOpen}
        overdrive={overdrive}
        triggerSource={triggerSource}
        onUnlock={unlockEgg}
        onClose={() => setEggOpen(false)}
        onToggleOverdrive={setOverdrive}
      />
    </div>
  )
}
