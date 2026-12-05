// Ambient Background Neon Orbs
// `orbs` holds the inline styles (opacity / transform) set by the token playground.
export default function AmbientOrbs({ orbs }) {
  return (
    <>
      <div
        className="fixed top-[-120px] left-[-100px] w-[420px] h-[420px] rounded-full bg-cyberPink/20 blur-[130px] pointer-events-none z-0 transition-all duration-700"
        style={orbs.pink}
      ></div>
      <div
        className="fixed bottom-[-120px] right-[-80px] w-[460px] h-[460px] rounded-full bg-electricCyan/15 blur-[140px] pointer-events-none z-0 transition-all duration-700"
        style={orbs.cyan}
      ></div>
    </>
  );
}
