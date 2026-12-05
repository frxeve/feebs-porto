import { useState } from 'react';

export default function Navbar({ onOpenResume }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-[#0B0D17]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyberPink to-electricCyan p-[1.5px] shadow-lg shadow-cyberPink/20 group-hover:rotate-6 transition-transform">
            <div className="w-full h-full bg-space rounded-[10px] flex items-center justify-center font-mono font-bold text-sm text-white">
              F<span className="text-electricCyan">.</span>
            </div>
          </div>
          <span className="font-display font-bold text-lg sm:text-xl tracking-tight text-crispWhite">
            Feebs<span className="text-cyberPink">.</span><span className="text-electricCyan font-mono text-sm">dev</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slateText">
          <a href="#about" className="hover:text-electricCyan transition-colors">About</a>
          <a href="#experience" className="hover:text-electricCyan transition-colors">Experience</a>
          <a href="#projects" className="hover:text-electricCyan transition-colors">Projects</a>
          <a href="#skills" className="hover:text-electricCyan transition-colors">Stack & Craft</a>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <a href="#contact" className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-semibold btn-electric-cyan">
            <i className="fa-regular fa-paper-plane"></i> Let's Talk
          </a>
          <button onClick={onOpenResume} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white btn-cyber-pink cursor-pointer">
            <i className="fa-solid fa-file-arrow-down"></i>
            <span>CV Summary</span>
          </button>
          {/* Mobile Menu Toggle */}
          <button
            aria-label="Toggle Menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="md:hidden p-2.5 rounded-xl bg-surface border border-white/10 text-crispWhite hover:border-electricCyan"
          >
            <i className="fa-solid fa-bars"></i>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <div className={`${menuOpen ? '' : 'hidden '}md:hidden bg-surface/95 backdrop-blur-xl border-b border-white/10 px-6 py-4 space-y-3`}>
        <a href="#about" className="block py-2 text-sm text-slateText hover:text-electricCyan">About & Token Playground</a>
        <a href="#experience" className="block py-2 text-sm text-slateText hover:text-electricCyan">Experience Timeline</a>
        <a href="#projects" className="block py-2 text-sm text-slateText hover:text-electricCyan">Featured Projects</a>
        <a href="#skills" className="block py-2 text-sm text-slateText hover:text-electricCyan">Tech Stack & Design Craft</a>
        <a href="#contact" className="block py-2 text-sm text-cyberPink font-semibold">Contact & Socials</a>
      </div>
    </header>
  );
}
