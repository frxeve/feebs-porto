import { EMAIL, LINKEDIN_URL, INSTAGRAM_URL } from '../data/constants';

export default function Contact({ onCopyEmail }) {
  return (
    <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20">
      <div className="glass-card rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
        {/* Decorative Top Gradient Line */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyberPink via-purple-500 to-electricCyan"></div>

        <span className="inline-block px-3 py-1 rounded-full bg-cyberPink/15 border border-cyberPink/30 text-cyberPink font-mono text-xs mb-4">
          // Let's Build Something Memorable
        </span>
        <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-crispWhite max-w-2xl mx-auto leading-tight">
          Ready to elevate your <span className="text-neon-gradient">product interface?</span>
        </h2>
        <p className="text-slateText text-sm sm:text-base max-w-xl mx-auto mt-4 mb-8">
          Whether you need a scalable Vue/React front-end, an enterprise design system in Figma, or creative UI/UX collaboration—let's connect!
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <button onClick={onCopyEmail} className="px-6 py-3.5 rounded-2xl font-semibold text-sm text-white btn-cyber-pink inline-flex items-center gap-2.5 cursor-pointer">
            <i className="fa-regular fa-copy"></i>
            <span>Copy Email: {EMAIL}</span>
          </button>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="px-6 py-3.5 rounded-2xl font-semibold text-sm btn-electric-cyan inline-flex items-center gap-2.5">
            <i className="fa-brands fa-linkedin"></i>
            <span>LinkedIn Profile</span>
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="px-6 py-3.5 rounded-2xl font-semibold text-sm bg-surface border border-white/15 text-crispWhite hover:border-cyberPink hover:text-cyberPink transition-all inline-flex items-center gap-2.5">
            <i className="fa-brands fa-instagram"></i>
            <span>@feebspectrum.gallery</span>
          </a>
        </div>
      </div>

      <footer className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slateText font-mono">
        <p>© 2026 Febriana (Feebs.dev). Crafted with 60-30-10 Cyber-Sakura & Electric Cyan.</p>
        <p>Jakarta, Indonesia • Built with Precision</p>
      </footer>
    </section>
  );
}
