const TIME_BADGE = 'text-xs font-mono px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-slateText self-start';

const experiences = [
  {
    // Role 1: PT PP London Sumatra Indonesia Tbk (Latest)
    dot: 'bg-cyberPink ring-4 ring-cyberPink/25 shadow-lg shadow-cyberPink',
    latest: true,
    title: 'Application Engineer (Front-End & UI/UX)',
    company: 'PT PP London Sumatra Indonesia Tbk (Lonsum) • Jakarta',
    companyColor: 'text-electricCyan',
    period: 'Present',
    bullets: [
      <>Architecting and developing internal corporate web portals (<span className="text-crispWhite font-medium">AgriConnect / IndoAgri</span> & <span className="text-crispWhite font-medium">Lonsum E-Learning</span>) using modular WordPress & Vue 3 workflows.</>,
      <>Establishing standardized UI/UX styling guides, design tokens, and interactive modals (such as the <span className="text-crispWhite">Ideku</span> employee innovation submission workflow).</>,
      <>Creating bespoke flat-vector SVG illustrations and responsive front-end components tailored for cross-device enterprise usability.</>,
    ],
  },
  {
    // Role 2: Grahadi Digital Technology
    dot: 'bg-electricCyan ring-4 ring-electricCyan/20',
    title: 'Front-end Developer',
    company: 'Grahadi Digital Technology • South Jakarta',
    companyColor: 'text-electricCyan',
    period: 'Dec 2024 – 2025',
    bullets: [
      <>Translated high-fidelity Figma designs into responsive <span className="text-crispWhite font-medium">React.js & Next.js</span> interfaces styled with Tailwind CSS.</>,
      <>Engineered core HR & compliance features including certificate revocation, employee suspension/unsuspension, and deletion workflows.</>,
      <>Integrated REST APIs via Postman and managed complex application state using <span className="text-crispWhite font-medium">Redux</span>, including top-up balance and transaction history modules.</>,
    ],
  },
  {
    // Role 3: CodingBar Indonesia
    dot: 'bg-surfaceLight border-2 border-cyberPink',
    title: 'Staff Programming Tutor',
    company: 'CodingBar Indonesia • North Jakarta',
    companyColor: 'text-cyberPink',
    period: 'Sep 2024 – Dec 2024',
    bullets: [
      <>Taught interactive game development classes at an international school and delivered tailored private coding mentorship.</>,
      <>Hosted live educational IT streams 3x weekly and produced short-form developer content for YouTube Shorts.</>,
    ],
  },
  {
    // Role 4: Niagahoster
    dot: 'bg-surfaceLight border-2 border-electricCyan',
    title: 'UI/UX Designer (Project-Based Internship)',
    company: 'Niagahoster • Jakarta',
    companyColor: 'text-electricCyan',
    period: 'Jun 2024',
    bullets: [
      <>Transformed structural wireframes into colorful, accessible Hi-Fi prototypes in Figma.</>,
      <>Conducted user flow testing and iterated on visual hierarchy based on usability feedback.</>,
    ],
  },
  {
    // Role 5: HelloCation & Surya Citra Media (SCTV)
    dot: 'bg-surfaceLight border-2 border-white/40',
    title: 'Web Developer & Web Designer Intern',
    company: 'HelloCation & Surya Citra Media (SCTV Tower) • Jakarta',
    companyColor: 'text-cyberPink',
    period: 'Aug 2023 – May 2024',
    bullets: [
      <>Revamped modern brand illustrations, Apostille price lists, and Mentorship service pages on <span className="text-crispWhite font-mono text-xs">hellocation.id</span>.</>,
      <>Built responsive, accessible recruitment web interfaces for <span className="text-crispWhite font-mono text-xs">career.scm.co.id</span> using HTML, CSS, JavaScript, and Vue.js.</>,
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/[0.06]">
      <div className="max-w-3xl mb-14">
        <span className="text-xs font-mono uppercase tracking-widest text-cyberPink">// Career Journey</span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-crispWhite mt-2">
          Work <span className="text-neon-gradient">Experience</span>
        </h2>
        <p className="text-slateText text-sm sm:text-base mt-2">
          Hands-on experience shipping production front-end interfaces, enterprise design systems, and interactive web applications across Jakarta.
        </p>
      </div>

      {/* Vertical Glowing Timeline */}
      <div className="relative pl-6 sm:pl-10 space-y-8 before:content-[''] before:absolute before:left-2 sm:before:left-3.5 before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-cyberPink before:via-electricCyan before:to-transparent">
        {experiences.map((exp) => (
          <div key={exp.title + exp.company} className="relative glass-card rounded-3xl p-6 sm:p-8">
            <span className={`absolute -left-[25px] sm:-left-[35px] top-8 w-4 h-4 rounded-full ${exp.dot}`}></span>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                {exp.latest && (
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-cyberPink/15 border border-cyberPink/30 text-cyberPink font-mono text-[11px] font-semibold mb-2">
                    LATEST ROLE • ENTERPRISE
                  </div>
                )}
                <h3 className="font-display font-bold text-xl text-crispWhite">{exp.title}</h3>
                <p className={`${exp.companyColor} font-medium text-sm`}>{exp.company}</p>
              </div>
              <span className={TIME_BADGE}>{exp.period}</span>
            </div>
            <ul className="space-y-2 text-sm text-slateText list-disc list-inside leading-relaxed">
              {exp.bullets.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
