export default function Footer() {
  return (
    <footer className="mt-20 border-t border-ink">
      <div className="bg-ink text-paper">
        <div className="mx-auto max-w-[1240px] grid grid-cols-1 md:grid-cols-4 gap-8 px-6 py-12">
          <div className="md:col-span-2">
            <p className="font-display text-3xl uppercase">LigaBracket</p>
            <p className="mt-2 font-serif italic text-paper/70 max-w-sm">
              An almanac for the bracket-keepers. Print clean. Score clean. Crown the champion.
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider2 text-paper/60">Sections</p>
            <ul className="mt-3 space-y-1.5 font-serif">
              <li><a href="/" className="hover:text-vermilion">Front Page</a></li>
              <li><a href="/dashboard" className="hover:text-vermilion">Tournaments</a></li>
              <li><a href="/create" className="hover:text-vermilion">New Entry</a></li>
              <li><a href="/history" className="hover:text-vermilion">Archive</a></li>
            </ul>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider2 text-paper/60">Colophon</p>
            <p className="mt-3 font-serif italic text-paper/80 text-sm">
              Set in Archivo Black, Fraunces &amp; JetBrains Mono.<br />Printed on virtual newsprint.
            </p>
          </div>
        </div>
        <div className="border-t border-paper/15">
          <div className="mx-auto max-w-[1240px] px-6 py-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider2 text-paper/60">
            <span>&copy; {new Date().getFullYear()} LigaBracket</span>
            <span>End of Page &mdash;30&mdash;</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
