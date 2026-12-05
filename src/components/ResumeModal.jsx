import { EMAIL, LINKEDIN_URL } from '../data/constants';

export default function ResumeModal({ open, onClose, onCopyEmail }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-card bg-[#131629] border border-electricCyan/30 rounded-3xl max-w-xl w-full p-6 sm:p-8 relative shadow-2xl">
        <button
          onClick={onClose}
          aria-label="Close CV Modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white/5 hover:bg-cyberPink hover:text-white text-slateText flex items-center justify-center transition-colors cursor-pointer"
        >
          <i className="fa-solid fa-xmark"></i>
        </button>
        <div className="space-y-4">
          <span className="px-2.5 py-1 rounded-md bg-electricCyan/15 text-electricCyan font-mono text-xs">Quick Profile Snapshot</span>
          <h3 className="font-display font-bold text-2xl text-crispWhite">Febriana — Front-End & UI/UX</h3>
          <p className="text-sm text-slateText leading-relaxed">
            Information Systems graduate (GPA 3.91/4.00) with proven experience building enterprise portals at <strong className="text-crispWhite">PT PP London Sumatra Indonesia Tbk</strong> and React/Next.js applications at <strong className="text-crispWhite">Grahadi Digital Technology</strong>.
          </p>
          <div className="p-4 rounded-2xl bg-[#0B0D17] border border-white/10 space-y-2 text-xs font-mono">
            <p><span className="text-cyberPink">Location:</span> Jakarta, Indonesia</p>
            <p><span className="text-electricCyan">Core Stack:</span> Vue 3, React, Next.js, Tailwind CSS, Figma</p>
            <p><span className="text-cyberPink">Email:</span> {EMAIL}</p>
          </div>
          <div className="pt-2 flex flex-wrap gap-3">
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="flex-1 text-center py-3 rounded-xl btn-cyber-pink text-white font-semibold text-xs">
              Open Full LinkedIn
            </a>
            <button
              onClick={() => {
                onCopyEmail();
                onClose();
              }}
              className="flex-1 py-3 rounded-xl btn-electric-cyan font-semibold text-xs cursor-pointer"
            >
              Copy Email Address
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
