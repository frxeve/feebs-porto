import TokenCard from "./TokenCard";
import { EMAIL, LINKEDIN_URL, INSTAGRAM_URL } from "../data/constants";
import feebsPhoto from "../assets/feebs-hero.png";

export default function Hero({ onCopyEmail, onGlowChange }) {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:pt-20 lg:pb-28"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Status Pill */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface border border-white/10 shadow-inner">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-electricCyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-electricCyan"></span>
            </span>
            <span className="text-xs font-mono text-slateText">
              Available for Creative Collaborations{" "}
              <span className="text-white/30 mx-1">•</span>{" "}
              <span className="text-crispWhite font-medium">Jakarta, ID</span>
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.12] tracking-tight text-crispWhite">
            Hi, I’m <span className="text-neon-gradient">Febriana</span> —<br />
            Front-End Developer &<br />
            <span className="relative inline-block">
              UI/UX Designer
              <span className="absolute -bottom-1.5 left-0 w-full h-1 rounded-full bg-gradient-to-r from-cyberPink to-electricCyan"></span>
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-lg text-slateText max-w-2xl leading-relaxed">
            Crafting intuitive{" "}
            <span className="text-electricCyan font-mono text-sm">
              UI/UX mockups
            </span>{" "}
            for mobile and web apps, and slicing designs into responsive,
            production-ready web interfaces using{" "}
            <span className="text-crispWhite font-medium">
              Vue 3, React, Next.js, and Figma
            </span>
            .
          </p>
          
          {/* <p className="text-base sm:text-lg text-slateText max-w-2xl leading-relaxed">
            Bridging expressive visual craft with scalable engineering. Currently building enterprise web portals and crafting clean, <span className="text-electricCyan font-mono text-sm">8-pt grid</span> design systems with <span className="text-crispWhite font-medium">Vue 3, React, Next.js, and Figma</span>.
          </p> */}

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="px-6 py-3.5 rounded-2xl font-semibold text-sm text-white btn-cyber-pink inline-flex items-center gap-2.5"
            >
              <span>Explore Projects</span>
              <i className="fa-solid fa-arrow-right text-xs"></i>
            </a>
            <a
              href="#experience"
              className="px-6 py-3.5 rounded-2xl font-semibold text-sm btn-electric-cyan inline-flex items-center gap-2.5"
            >
              <i className="fa-solid fa-briefcase text-xs"></i>
              <span>View Experience</span>
            </a>
          </div>

          {/* Social Quick Links */}
          <div className="pt-4 flex flex-wrap items-center gap-4 text-sm text-slateText">
            <span className="text-xs font-mono uppercase tracking-wider text-white/40">
              Connect:
            </span>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface/80 border border-white/10 hover:border-electricCyan hover:text-electricCyan transition-all"
            >
              <i className="fa-brands fa-linkedin text-electricCyan"></i>
              <span className="text-xs font-medium">
                linkedin.com/in/febrianaa
              </span>
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface/80 border border-white/10 hover:border-cyberPink hover:text-cyberPink transition-all"
            >
              <i className="fa-brands fa-instagram text-cyberPink"></i>
              <span className="text-xs font-medium">@feebspectrum.gallery</span>
            </a>
            <button
              onClick={onCopyEmail}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface/80 border border-white/10 hover:border-white/30 hover:text-white transition-all cursor-pointer"
            >
              <i className="fa-regular fa-envelope text-slateText"></i>
              <span className="text-xs font-mono">{EMAIL}</span>
            </button>
          </div>
        </div>

        {/* Right Interactive UI Visual Card */}
        <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
          {/* Ambient Neon Glow */}
          <div className="absolute inset-0 m-auto w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-cyberPink/25 via-transparent to-electricCyan/25 blur-3xl pointer-events-none" />

          <img
            src={feebsPhoto}
            alt="Febriana"
            className="relative z-10 w-full max-w-[360px] sm:max-w-[420px] object-contain drop-shadow-[0_12px_32px_rgba(255,42,133,0.22)] [mask-image:linear-gradient(to_bottom,black_80%,transparent_100%)]"
          />
          {/* <TokenCard onGlowChange={onGlowChange} /> */}
        </div>
      </div>
    </section>
  );
}
