import { useState } from 'react';

// Interactive Hero Token Card (Live Design System & Token Playground)
const LABELS = {
  pink: {
    text: 'Accent: Cyber Pink (#FF2A85)',
    className: 'text-xs font-mono text-cyberPink font-semibold',
  },
  cyan: {
    text: 'Accent: Electric Cyan (#00E5FF)',
    className: 'text-xs font-mono text-electricCyan font-semibold',
  },
  navy: {
    text: 'Base: Deep Space Navy (#0B0D17)',
    className: 'text-xs font-mono text-crispWhite font-semibold',
  },
};

export default function TokenCard({ onGlowChange }) {
  const [label, setLabel] = useState({
    text: 'Accent: Cyber Pink',
    className: 'text-xs font-mono text-cyberPink font-semibold',
  });
  const [isAltState, setIsAltState] = useState(false);

  const setGlowTheme = (theme) => {
    setLabel(LABELS[theme]);
    onGlowChange(theme);
  };

  const widgetClass = isAltState
    ? 'p-3.5 rounded-xl bg-surface border border-cyberPink/50 flex items-center justify-between transition-all'
    : 'p-3.5 rounded-xl bg-surface border border-electricCyan/30 flex items-center justify-between transition-all';

  const badgeClass = isAltState
    ? 'px-2 py-1 rounded-md bg-cyberPink/20 text-cyberPink font-mono text-[10px] font-semibold'
    : 'px-2 py-1 rounded-md bg-electricCyan/15 text-electricCyan font-mono text-[10px] font-semibold';

  return (
    <div id="token-card" className="glass-card rounded-3xl p-6 sm:p-7 relative animate-float shadow-2xl">
      {/* Top Window Bar */}
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/[0.08]">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-cyberPink"></span>
          <span className="w-3 h-3 rounded-full bg-amber-400"></span>
          <span className="w-3 h-3 rounded-full bg-electricCyan"></span>
          <span className="ml-2 text-xs font-mono text-slateText">feebs-design-tokens.json</span>
        </div>
        <span className="px-2.5 py-0.5 rounded-md bg-electricCyan/10 border border-electricCyan/30 text-electricCyan font-mono text-[11px]">
          8-pt Grid
        </span>
      </div>

      {/* Interactive Color Rule Switcher (60-30-10) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono uppercase tracking-wider text-slateText">Interactive 60-30-10 Palette</span>
          <span className={label.className}>{label.text}</span>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {/* 60% Dominant */}
          <button onClick={() => setGlowTheme('navy')} className="group text-left p-3 rounded-2xl bg-[#0B0D17] border border-white/15 hover:border-white/40 transition-all cursor-pointer">
            <div className="w-full h-8 rounded-lg bg-[#0B0D17] border border-white/20 mb-2 flex items-center justify-center text-[10px] font-mono text-slateText">60%</div>
            <p className="text-xs font-semibold text-crispWhite">Space Navy</p>
            <p className="text-[10px] font-mono text-slateText">#0B0D17</p>
          </button>

          {/* 10% Primary Accent */}
          <button onClick={() => setGlowTheme('pink')} className="group text-left p-3 rounded-2xl bg-surfaceLight border border-cyberPink/50 hover:border-cyberPink transition-all cursor-pointer">
            <div className="w-full h-8 rounded-lg bg-cyberPink mb-2 shadow-lg shadow-cyberPink/40 flex items-center justify-center text-[10px] font-mono text-white font-bold">10%</div>
            <p className="text-xs font-semibold text-crispWhite">Cyber Pink</p>
            <p className="text-[10px] font-mono text-cyberPink">#FF2A85</p>
          </button>

          {/* 10% Secondary Accent */}
          <button onClick={() => setGlowTheme('cyan')} className="group text-left p-3 rounded-2xl bg-surfaceLight border border-electricCyan/50 hover:border-electricCyan transition-all cursor-pointer">
            <div className="w-full h-8 rounded-lg bg-electricCyan mb-2 shadow-lg shadow-electricCyan/40 flex items-center justify-center text-[10px] font-mono text-space font-bold">10%</div>
            <p className="text-xs font-semibold text-crispWhite">Electric Cyan</p>
            <p className="text-[10px] font-mono text-electricCyan">#00E5FF</p>
          </button>
        </div>

        {/* Live Component State Preview */}
        <div className="p-4 rounded-2xl bg-[#0B0D17]/90 border border-white/[0.07] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-crispWhite">Component State Preview</span>
            <button
              onClick={() => setIsAltState((prev) => !prev)}
              className="px-2.5 py-1 rounded-lg bg-cyberPink/20 text-cyberPink border border-cyberPink/40 text-[11px] font-mono hover:bg-cyberPink hover:text-white transition-all cursor-pointer"
            >
              Toggle State
            </button>
          </div>

          {/* Mini Profile / Engineering Metric Widget */}
          <div className={widgetClass}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyberPink to-electricCyan flex items-center justify-center text-white font-bold text-sm">
                UI
              </div>
              <div>
                <p className="text-xs font-bold text-crispWhite">
                  {isAltState ? 'Design System • 8-pt Grid & Tokens' : 'Production Ready • Vue 3 + Figma'}
                </p>
                <p className="text-[11px] text-slateText">
                  {isAltState ? 'Figma Auto Layout → Clean Code' : 'GPA 3.91 • Enterprise & D2C Systems'}
                </p>
              </div>
            </div>
            <span className={badgeClass}>{isAltState ? 'SYNCED' : 'ACTIVE'}</span>
          </div>
        </div>

        {/* Code Snippet Footer */}
        <div className="font-mono text-[11px] text-slateText bg-[#080A12] p-3 rounded-xl border border-white/[0.05] overflow-x-auto">
          <span className="text-cyberPink">const</span> <span className="text-electricCyan">febriana</span> = {'{'} role: <span className="text-amber-300">'Frontend & UI/UX'</span>, grid: <span className="text-emerald-400">'8pt'</span> {'}'};
        </div>
      </div>
    </div>
  );
}
