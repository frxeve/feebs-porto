export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-card bg-[#131629] border border-white/15 rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          aria-label="Close Modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white/5 hover:bg-cyberPink hover:text-white text-slateText flex items-center justify-center transition-colors cursor-pointer"
        >
          <i className="fa-solid fa-xmark"></i>
        </button>

        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-electricCyan/15 border border-electricCyan/30 text-electricCyan font-mono text-xs mb-3">
            {project.categoryLabel}
          </span>
          <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-crispWhite mb-1">{project.title}</h3>
          <p className="text-xs font-mono text-cyberPink mb-5">{project.role}</p>

          <div className="space-y-4 text-sm text-slateText leading-relaxed">
            <div className="p-4 rounded-2xl bg-[#0B0D17] border border-white/10">
              <h4 className="font-display font-bold text-crispWhite text-xs uppercase tracking-wider mb-1.5">Focus & Context</h4>
              <p>{project.problem}</p>
            </div>

            <div>
              <h4 className="font-display font-bold text-crispWhite text-xs uppercase tracking-wider mb-2">Key Engineering & Design Highlights</h4>
              <ul className="space-y-2 list-disc list-inside">
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>

            <div className="pt-3 flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <span key={t} className="px-3 py-1 rounded-xl bg-surfaceLight border border-white/10 font-mono text-xs text-electricCyan">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
