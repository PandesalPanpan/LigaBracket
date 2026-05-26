import type { TournamentWithMatches } from '../../types/tournament';

interface Props { tournament: TournamentWithMatches; }

export default function LiveMasthead({ tournament }: Props) {
  const isLive = tournament.status === 'in_progress';
  const isDone = tournament.status === 'completed';

  return (
    <header className="relative border-y-4 border-double border-ink py-6 px-6 bg-paper">
      <div className="absolute top-3 right-4">
        {isLive && (
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-cap text-vermilion">
            <span className="w-2 h-2 rounded-full bg-vermilion animate-pulse" /> LIVE
          </span>
        )}
        {isDone && (
          <span className="stamp-badge text-base">FINAL</span>
        )}
      </div>
      <p className="eyebrow text-vermilion">Wire Service · {tournament.format === 'double' ? 'Double-Elimination' : 'Single-Elimination'}</p>
      <h1 className="font-display uppercase text-5xl md:text-7xl text-ink leading-none mt-2">{tournament.name}</h1>
      <p className="mt-3 font-serif italic text-ink-soft">{tournament.teams.length} entries · updated {new Date(tournament.updatedAt).toLocaleString()}</p>
    </header>
  );
}
