const CHIP_BASE = 'px-3 py-1.5 rounded-xl font-mono text-xs';
const CHIP_CYAN = 'bg-electricCyan/10 border border-electricCyan/30 text-electricCyan';
const CHIP_PINK = 'bg-cyberPink/10 border border-cyberPink/30 text-cyberPink';
const CHIP_NEUTRAL = 'bg-white/[0.05] border border-white/10 text-crispWhite';

const frontendSkills = [
  ['Vue 3 (Composition API)', CHIP_CYAN],
  ['React.js', CHIP_CYAN],
  ['Next.js', CHIP_CYAN],
  ['TypeScript / JS (ES6+)', CHIP_NEUTRAL],
  ['Tailwind CSS', CHIP_NEUTRAL],
  ['Bootstrap 5', CHIP_NEUTRAL],
  ['Redux', CHIP_NEUTRAL],
  ['AG Grid & Chart.js', CHIP_NEUTRAL],
  ['Framer Motion', CHIP_NEUTRAL],
];

const designSkills = [
  ['Figma (Auto Layout & Variables)', CHIP_PINK],
  ['Primitive & Semantic Tokens', CHIP_PINK],
  ['8-pt Grid System', CHIP_NEUTRAL],
  ['60-30-10 Color Rule', CHIP_NEUTRAL],
  ['Flat Vector SVG Illustration', CHIP_NEUTRAL],
  ['Interactive Prototyping', CHIP_NEUTRAL],
];

export default function Skills() {
  return (
    <section id="skills" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/[0.06]">
      <div className="mb-12">
        <span className="text-xs font-mono uppercase tracking-widest text-electricCyan">// Capabilities</span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-crispWhite mt-2">
          Tech Stack & <span className="text-neon-gradient">Design Craft</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Bento 1: Frontend Engineering */}
        <div className="lg:col-span-6 glass-card rounded-3xl p-7 flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-electricCyan/10 border border-electricCyan/30 flex items-center justify-center text-electricCyan text-xl mb-5">
              <i className="fa-solid fa-code"></i>
            </div>
            <h3 className="font-display font-bold text-xl text-crispWhite mb-2">Frontend Engineering</h3>
            <p className="text-sm text-slateText mb-6">
              Component-driven architecture, reactive state management, and high-performance styling.
            </p>
            <div className="flex flex-wrap gap-2">
              {frontendSkills.map(([name, style]) => (
                <span key={name} className={`${CHIP_BASE} ${style}`}>{name}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Bento 2: UI/UX & Visual Craft */}
        <div className="lg:col-span-6 glass-card rounded-3xl p-7 flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-cyberPink/10 border border-cyberPink/30 flex items-center justify-center text-cyberPink text-xl mb-5">
              <i className="fa-solid fa-pen-nib"></i>
            </div>
            <h3 className="font-display font-bold text-xl text-crispWhite mb-2">UI/UX & Visual Craft</h3>
            <p className="text-sm text-slateText mb-6">
              Systematic design tokens, strict spacing discipline, and expressive custom vector storytelling.
            </p>
            <div className="flex flex-wrap gap-2">
              {designSkills.map(([name, style]) => (
                <span key={name} className={`${CHIP_BASE} ${style}`}>{name}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Bento 3: Education & Credentials Full-Width Highlight */}
        <div className="lg:col-span-12 glass-card rounded-3xl p-7 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="md:col-span-2 space-y-2">
            <span className="text-xs font-mono text-cyberPink uppercase tracking-wider">Education & Honors</span>
            <h3 className="font-display font-bold text-xl text-crispWhite">
              Bachelor of Information Systems — Gunadarma University
            </h3>
            <p className="text-sm text-slateText leading-relaxed">
              Graduated with <span className="text-electricCyan font-mono font-semibold">GPA 3.91 / 4.00</span>. Featured Speaker at Academic Career Talk (BEM FIKTI 2025), Project Officer of TechnoFair 10.0, and Kampus Merdeka (PMM-MBKM) Data Science exchange alumna.
            </p>
          </div>
          <div className="flex flex-wrap md:justify-end gap-2.5">
            <span className="px-3.5 py-2 rounded-2xl bg-surfaceLight border border-electricCyan/30 text-xs font-mono text-electricCyan">
              <i className="fa-solid fa-award mr-1.5"></i>GPA 3.91/4.00
            </span>
            <span className="px-3.5 py-2 rounded-2xl bg-surfaceLight border border-cyberPink/30 text-xs font-mono text-cyberPink">
              <i className="fa-solid fa-language mr-1.5"></i>TOEFL 547 • JLPT N5
            </span>
            <span className="px-3.5 py-2 rounded-2xl bg-surfaceLight border border-white/15 text-xs font-mono text-crispWhite">
              <i className="fa-solid fa-microphone-lines mr-1.5"></i>Tech Speaker 2025
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
