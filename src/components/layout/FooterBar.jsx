/** Slim status-bar footer used on the About page. */
export default function FooterBar() {
  return (
    <footer className="max-w-[1340px] mx-auto px-4 md:px-6 pb-6">
      <div
        className="rounded-xl bg-ink-foot border border-white/5 px-5 md:px-6 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 font-mono text-[11px] md:text-[12px]"
        dir="ltr"
      >
        <p>
          <span className="font-bold text-cyan-300">SEMESTER 1 - 2025</span>
          <span className="text-white/30 mx-2">•</span>
          <span className="text-white/50">COLLEGE OF COMPUTER SCIENCE</span>
        </p>
        <p className="flex items-center gap-2 font-bold text-white/75">
          ASTRA WEB COMPLIANCE: WCAG 2.1 AA // RESPONSIVE ENGINE OK
          <span className="w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_6px_#67e8f9]" />
        </p>
      </div>
    </footer>
  );
}
