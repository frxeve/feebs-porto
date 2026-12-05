import { useState } from 'react';
import { projectsData } from '../data/projects';

const FILTERS = [
  { key: 'all', label: `All (${projectsData.length})` },
  { key: 'enterprise', label: 'Enterprise Web' },
  { key: 'uiux', label: 'UI/UX Design' },
  { key: 'ecommerce', label: 'E-Commerce' },
];

const ACTIVE_FILTER_CLASS = 'bg-cyberPink text-white shadow-lg shadow-cyberPink/30';
const INACTIVE_FILTER_CLASS = 'bg-surface border border-white/10 text-slateText hover:text-crispWhite hover:border-electricCyan/50';

function ProjectCard({ project, onSelect }) {
  const isPink = project.accent === 'pink';
  const iconGlow = isPink
    ? 'from-cyberPink/30 to-purple-600/20 border-cyberPink/40 text-cyberPink'
    : 'from-electricCyan/30 to-blue-600/20 border-electricCyan/40 text-electricCyan';

  return (
    <article
      className="glass-card rounded-3xl p-6 flex flex-col justify-between group cursor-pointer"
      onClick={() => onSelect(project.id)}
    >
      <div>
        {/* Visual Header Banner inside Card */}
        <div className={`h-36 rounded-2xl bg-gradient-to-br ${iconGlow} border mb-5 p-4 flex flex-col justify-between relative overflow-hidden`}>
          <div className="flex items-center justify-between z-10">
            <span className="px-2.5 py-1 rounded-lg bg-[#0B0D17]/80 backdrop-blur-md border border-white/10 font-mono text-[11px] text-crispWhite">
              {project.categoryLabel}
            </span>
            <span className="w-8 h-8 rounded-xl bg-[#0B0D17]/80 flex items-center justify-center text-xs group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-arrow-up-right-from-square"></i>
            </span>
          </div>
          <div className="z-10">
            <p className="font-mono text-[11px] opacity-80 truncate">{project.role}</p>
          </div>
          {/* Decorative Abstract Grid Circle */}
          <div className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full border border-white/15 bg-white/[0.03]"></div>
        </div>

        <h3 className="font-display font-bold text-lg text-crispWhite group-hover:text-electricCyan transition-colors mb-2">
          {project.title}
        </h3>
        <p className="text-sm text-slateText leading-relaxed mb-5">
          {project.summary}
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.06]">
        {project.tags.map((tag) => (
          <span key={tag} className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] font-mono text-[11px] text-slateText">
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function Projects({ onSelectProject }) {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all'
    ? projectsData
    : projectsData.filter((p) => p.category === filter);

  return (
    <section id="projects" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/[0.06]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-electricCyan">// Selected Works</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-crispWhite mt-2">
            Featured <span className="text-neon-gradient">Projects & Case Studies</span>
          </h2>
          <p className="text-slateText text-sm sm:text-base mt-2 max-w-xl">
            From enterprise agricultural portals and real-time safety dashboards to D2C marketplaces and flat-vector UI concepts. Click any card to inspect the breakdown.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
                filter === f.key ? ACTIVE_FILTER_CLASS : INACTIVE_FILTER_CLASS
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} onSelect={onSelectProject} />
        ))}
      </div>
    </section>
  );
}
