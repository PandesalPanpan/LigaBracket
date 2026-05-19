import { useEffect } from 'react';
import TournamentList from '../components/tournament/TournamentList';
import { useTournamentActions } from '../hooks/useTournament';

export default function HistoryPage() {
  const { tournaments, fetchTournaments, loading } = useTournamentActions();

  useEffect(() => { fetchTournaments(); }, [fetchTournaments]);

  const completed = tournaments.filter((t) => t.status === 'completed');

  return (
    <div className="flex flex-col gap-10">
      <header className="triple-rule pb-5 pt-5">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div>
            <p className="eyebrow mb-2">Section IV</p>
            <h1 className="font-display uppercase text-6xl leading-[0.9]">
              The <span className="italic font-serif font-light text-vermilion">Archive</span>
            </h1>
            <p className="mt-3 font-serif italic text-ink-soft text-lg">
              Champions filed for posterity. The record stands.
            </p>
          </div>
          <div className="text-right">
            <p className="eyebrow">Crowned Champions</p>
            <p className="num font-display text-5xl">{String(completed.length).padStart(2, '0')}</p>
          </div>
        </div>
      </header>

      {loading ? (
        <p className="font-mono text-[10px] uppercase tracking-wider2 text-ink-mute">Loading archive...</p>
      ) : null}

      <TournamentList
        tournaments={completed}
        emptyMessage="No champions on record yet — finish a bracket to write history."
      />
    </div>
  );
}
