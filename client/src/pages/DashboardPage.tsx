import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import TournamentList from '../components/tournament/TournamentList';
import { useTournamentActions } from '../hooks/useTournament';

type Filter = 'all' | 'pending' | 'in_progress' | 'completed';

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'in_progress', label: 'Live' },
  { key: 'pending', label: 'Pending' },
  { key: 'completed', label: 'Archived' },
];

export default function DashboardPage() {
  const { tournaments, fetchTournaments, loading, error } = useTournamentActions();
  const [filter, setFilter] = useState<Filter>('all');

  useEffect(() => {
    fetchTournaments();
  }, [fetchTournaments]);

  const filtered = useMemo(() => {
    if (filter === 'all') return tournaments;
    return tournaments.filter((t) => t.status === filter);
  }, [filter, tournaments]);

  return (
    <div className="flex flex-col gap-10">
      {/* Section masthead */}
      <header className="triple-rule pb-5 pt-5">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div>
            <p className="eyebrow mb-2">Section II</p>
            <h1 className="font-display uppercase text-6xl leading-[0.9]">
              The <span className="italic font-serif font-light text-vermilion">Tournaments</span>
            </h1>
            <p className="mt-3 font-serif italic text-ink-soft text-lg">
              Brackets in motion. Choose one, score the matches, crown the winner.
            </p>
          </div>
          <Link to="/create"><Button variant="secondary" size="lg">+ New Tournament</Button></Link>
        </div>
      </header>

      {/* Filter chips */}
      <nav className="flex items-center gap-1 flex-wrap">
        {FILTERS.map((f) => {
          const count = f.key === 'all' ? tournaments.length : tournaments.filter((t) => t.status === f.key).length;
          const active = filter === f.key;
          return (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`flex items-center gap-2 px-4 py-2 font-mono text-[10px] uppercase tracking-cap border transition-base ${
                active
                  ? 'bg-ink text-paper border-ink'
                  : 'bg-paper text-ink border-ink hover:bg-ink hover:text-paper'
              }`}
            >
              {f.label}
              <span className={`num ${active ? 'text-vermilion' : 'text-ink-mute'}`}>{String(count).padStart(2, '0')}</span>
            </button>
          );
        })}
        <div className="ml-auto font-mono text-[10px] uppercase tracking-wider2 text-ink-mute">
          {loading ? 'Loading...' : `${filtered.length} on file`}
        </div>
      </nav>

      {error ? (
        <div className="border border-vermilion bg-paper px-4 py-3 font-mono text-xs text-vermilion">{error}</div>
      ) : null}

      <TournamentList
        tournaments={filtered}
        emptyMessage="No tournaments on file — create the first entry."
      />
    </div>
  );
}
