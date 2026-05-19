import { Link } from 'react-router-dom';
import { Tournament } from '../../types/tournament';

interface TournamentCardProps {
  tournament: Tournament;
}

const formatLabel: Record<Tournament['format'], string> = {
  single: 'Single Elimination',
  double: 'Double Elimination',
};

const statusConfig: Record<Tournament['status'], { label: string; tone: string }> = {
  pending: { label: 'Pending', tone: 'bg-paper-dim text-ink border-ink' },
  in_progress: { label: 'Live', tone: 'bg-vermilion text-paper border-vermilion' },
  completed: { label: 'Final', tone: 'bg-ink text-paper border-ink' },
};

export default function TournamentCard({ tournament }: TournamentCardProps) {
  const status = statusConfig[tournament.status];
  const date = new Date(tournament.createdAt);
  const dateString = date.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });

  return (
    <Link
      to={`/tournament/${tournament.id}`}
      className="almanac-card-hover flex flex-col p-5 group relative"
    >
      {/* Top meta strip */}
      <div className="flex items-center justify-between border-b border-ink/30 pb-3">
        <span className="font-mono text-[10px] uppercase tracking-wider2 text-ink-mute">
          {dateString}
        </span>
        <span className={`font-mono text-[9px] uppercase tracking-cap px-2 py-0.5 border ${status.tone}`}>
          {status.label}
        </span>
      </div>

      {/* Title */}
      <h3 className="mt-4 font-display uppercase text-2xl leading-[0.95] text-ink group-hover:text-vermilion transition-base">
        {tournament.name}
      </h3>

      {/* Format / team count */}
      <div className="mt-4 flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Format</p>
          <p className="font-serif italic text-[15px] text-ink mt-0.5">{formatLabel[tournament.format]}</p>
        </div>
        <div className="text-right">
          <p className="eyebrow">Teams</p>
          <p className="num text-2xl font-bold text-ink leading-none mt-0.5">
            {String(tournament.teams.length).padStart(2, '0')}
          </p>
        </div>
      </div>

      {/* Winner row */}
      {tournament.status === 'completed' && tournament.winner ? (
        <div className="mt-5 border-t-2 border-double border-ink pt-3 flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider2 text-ink-mute">Champion</span>
          <span className="font-display uppercase text-vermilion tracking-cap text-sm">
            {tournament.winner}
          </span>
        </div>
      ) : (
        <div className="mt-5 border-t border-ink/30 pt-3 flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider2 text-ink-mute">View bracket</span>
          <span className="font-mono text-[11px] text-ink group-hover:text-vermilion transition-base">&rarr;</span>
        </div>
      )}
    </Link>
  );
}
