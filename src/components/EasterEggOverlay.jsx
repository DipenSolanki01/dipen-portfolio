import { useEffect, useRef, useState } from 'react'
import { Crown, RotateCcw, Sparkles, X, Zap } from 'lucide-react'

const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
]

function playFanfare() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return
    const ctx = new AudioCtx()
    const now = ctx.currentTime
    // Crisp tactical Valorant-meets-retro chime arpeggio
    const notes = [523.25, 659.25, 783.99, 1046.5]
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = i === notes.length - 1 ? 'triangle' : 'sine'
      osc.frequency.setValueAtTime(freq, now + i * 0.085)
      gain.gain.setValueAtTime(0.001, now + i * 0.085)
      gain.gain.exponentialRampToValueAtTime(0.11, now + i * 0.085 + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.085 + 0.45)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now + i * 0.085)
      osc.stop(now + i * 0.085 + 0.48)
    })
  } catch {
    // AudioContext blocked or unavailable — silently continue
  }
}

export default function EasterEggOverlay({
  lang,
  open,
  overdrive,
  triggerSource,
  onUnlock,
  onClose,
  onToggleOverdrive,
}) {
  const konamiIdx = useRef(0)
  const typedBuf = useRef('')
  const [pulseCount, setPulseCount] = useState(0)

  const copy =
    lang === 'jp'
      ? {
          kicker: 'シークレット実績解除 // PROTOCOL ACE',
          title: '隠し開発ルームを発見！',
          subtitle:
            '通常の採用ページではなく、好奇心あふれる探索者だけが到達できる「LV.99 オーバードライブ・モード」を起動しました。',
          methodLabel: '解除ルート',
          noteTitle: 'S.D からのシークレットメモ',
          noteBody:
            'まだ実務は LV.01 のスタート地点ですが、夜に LeetCode を解いたり、3Dモデリングをいじったり、Valorant でエイムを磨いたりしながら毎日コツコツ成長中です。このイースターエッグを見つけてくれてありがとう！',
          keepBtn: 'ハイパーワープを維持して閉じる',
          resetBtn: 'LV.01 に戻す',
          closeBtn: '閉じる',
          statusOn: 'OVERDRIVE: ON (LV.99 プレビュー)',
          statusOff: 'OVERDRIVE: OFF (LV.01 通常モード)',
          triggerNames: {
            clicks: 'LV.01 バッジ 5連タップ',
            konami: 'コナミコマンド (↑↑↓↓←→←→BA)',
            code: 'シークレットワード「ACE」',
          },
        }
      : {
          kicker: 'SECRET ACHIEVEMENT UNLOCKED // PROTOCOL ACE',
          title: 'You Found the Hidden Dev Room!',
          subtitle:
            'Most visitors only scroll through the starter build. You triggered the secret LV.99 Overdrive Mode.',
          methodLabel: 'UNLOCKED VIA',
          noteTitle: 'SECRET DEV NOTE FROM S.D',
          noteBody:
            'Still honestly at LV.01 in my career — grinding LeetCode, experimenting with 3D modeling, and chasing crisp Valorant rounds after hours. Thanks for poking around and finding this easter egg!',
          keepBtn: 'KEEP HYPER-WARP ON',
          resetBtn: 'RETURN TO LV.01',
          closeBtn: 'CLOSE',
          statusOn: 'OVERDRIVE: ON (LV.99 PREVIEW)',
          statusOff: 'OVERDRIVE: OFF (LV.01 STARTER)',
          triggerNames: {
            clicks: 'LV.01 Badge ×5 Combo',
            konami: 'Konami Code (↑↑↓↓←→←→BA)',
            code: 'Secret Keyword "ACE"',
          },
        }

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return

      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key

      // Check Konami Code sequence
      if (key === KONAMI[konamiIdx.current]) {
        konamiIdx.current += 1
        if (konamiIdx.current === KONAMI.length) {
          konamiIdx.current = 0
          playFanfare()
          setPulseCount((n) => n + 1)
          onUnlock('konami')
          return
        }
      } else {
        konamiIdx.current = key === KONAMI[0] ? 1 : 0
      }

      // Check secret typed word: "ace" or "lv99"
      if (key.length === 1 && /[a-z0-9]/.test(key)) {
        typedBuf.current = (typedBuf.current + key).slice(-6)
        if (typedBuf.current.endsWith('ace') || typedBuf.current.endsWith('lv99')) {
          typedBuf.current = ''
          playFanfare()
          setPulseCount((n) => n + 1)
          onUnlock('code')
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onUnlock])

  // Broadcast overdrive state to the 3D space background
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('sd-overdrive', { detail: overdrive }))
  }, [overdrive])

  // Play sound when unlocked via click combo too
  useEffect(() => {
    if (open && triggerSource === 'clicks') {
      playFanfare()
      setPulseCount((n) => n + 1)
    }
  }, [open, triggerSource])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
    >
      <div className="hud-cut relative w-full max-w-lg overflow-hidden border border-amber-400/60 bg-[#0b1220]/95 p-6 shadow-2xl shadow-amber-500/20 sm:p-7">
        {/* Top shimmer bar */}
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-amber-300 to-[#ff4655]" />

        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm border border-slate-700 text-slate-400 transition-colors hover:border-amber-400/60 hover:text-amber-200"
          aria-label={copy.closeBtn}
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-3 inline-flex items-center gap-2 rounded-sm border border-amber-400/50 bg-amber-500/15 px-3 py-1 font-mono text-[10px] font-bold tracking-widest text-amber-300">
          <Crown className="h-3.5 w-3.5" />
          {copy.kicker}
        </div>

        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{copy.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">{copy.subtitle}</p>

        <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[11px]">
          <span className="rounded-sm border border-slate-700 bg-slate-900/80 px-2.5 py-1 text-slate-300">
            <span className="text-slate-500">{copy.methodLabel}: </span>
            <span className="text-cyan-300">
              {copy.triggerNames[triggerSource] || copy.triggerNames.clicks}
            </span>
          </span>
          <span
            className={`rounded-sm border px-2.5 py-1 font-semibold ${
              overdrive
                ? 'border-amber-400/50 bg-amber-500/15 text-amber-300'
                : 'border-slate-700 bg-slate-900/80 text-slate-400'
            }`}
          >
            {overdrive ? copy.statusOn : copy.statusOff}
          </span>
        </div>

        <div className="hud-cut-sm mt-5 border border-cyan-400/30 bg-slate-950/60 p-4">
          <div className="mb-1.5 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            {copy.noteTitle}
          </div>
          <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">{copy.noteBody}</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={() => {
              if (!overdrive) onToggleOverdrive(true)
              onClose()
            }}
            className="hud-cut-sm inline-flex cursor-pointer items-center gap-2 bg-gradient-to-r from-amber-400 via-yellow-300 to-cyan-300 px-4 py-2 font-mono text-xs font-bold tracking-wider text-slate-950 transition-all hover:brightness-110"
          >
            <Zap className="h-3.5 w-3.5" />
            {copy.keepBtn}
          </button>

          <button
            onClick={() => {
              onToggleOverdrive(false)
              onClose()
            }}
            className="hud-cut-sm inline-flex cursor-pointer items-center gap-2 border border-slate-600 bg-slate-900/80 px-4 py-2 font-mono text-xs font-semibold tracking-wider text-slate-200 transition-colors hover:border-slate-400"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {copy.resetBtn}
          </button>
        </div>

        <div className="mt-4 font-mono text-[10px] tracking-widest text-slate-500">
          TRANSMISSION #{pulseCount} // GG WP
        </div>
      </div>
    </div>
  )
}
