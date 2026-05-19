import { NavLink, Link } from 'react-router-dom';

const linkClasses = ({ isActive }: { isActive: boolean }) =>
  `font-mono text-[11px] uppercase tracking-cap pb-0.5 border-b-2 transition-base ${
    isActive ? 'text-ink border-vermilion' : 'text-ink-soft border-transparent hover:text-ink hover:border-ink'
  }`;

function todayStamp() {
  const d = new Date();
  return d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

export default function Header() {
  return (
    <header className="bg-paper sticky top-0 z-40 border-b border-ink">
      {/* Top dateline strip */}
      <div className="bg-ink text-paper">
        <div className="mx-auto max-w-[1240px] flex items-center justify-between px-6 py-1.5 font-mono text-[10px] uppercase tracking-wider2">
          <span>Vol. I &middot; No. 001</span>
          <span className="hidden md:inline">{todayStamp()}</span>
          <span>Single &amp; Double Elim &middot; Print Edition</span>
        </div>
      </div>
      <div className="mx-auto max-w-[1240px] flex items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-display text-2xl uppercase tracking-tight text-ink">Liga</span>
          <span className="font-serif italic text-2xl text-vermilion">Bracket</span>
          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-wider2 text-ink-mute ml-1 border-l border-ink-mute pl-2">
            Almanac
          </span>
        </Link>
        <nav className="flex items-center gap-7">
          <NavLink to="/" className={linkClasses} end>
            Front&nbsp;Page
          </NavLink>
          <NavLink to="/dashboard" className={linkClasses}>
            Tournaments
          </NavLink>
          <NavLink to="/create" className={linkClasses}>
            New&nbsp;Entry
          </NavLink>
          <NavLink to="/history" className={linkClasses}>
            Archive
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
