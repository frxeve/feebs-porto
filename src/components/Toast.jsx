// Toast notification: always mounted so the slide/fade transition can play
export default function Toast({ visible, message }) {
  return (
    <div
      className={`fixed bottom-6 right-6 z-50 pointer-events-none transition-all duration-300 ${
        visible ? '' : 'translate-y-20 opacity-0'
      }`}
    >
      <div className="px-4 py-3 rounded-2xl bg-[#131629] border border-electricCyan shadow-lg shadow-electricCyan/25 flex items-center gap-3 text-xs font-mono text-crispWhite">
        <i className="fa-solid fa-circle-check text-electricCyan text-base"></i>
        <span>{message}</span>
      </div>
    </div>
  );
}
