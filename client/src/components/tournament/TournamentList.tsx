import { Tournament } from '../../types/tournament';
import TournamentCard from './TournamentCard';

interface TournamentListProps {
  tournaments: Tournament[];
  emptyMessage?: string;
}

export default function TournamentList({ tournaments, emptyMessage }: TournamentListProps) {
  if (!tournaments.length) {
    return (
      <div className="almanac-card p-12 text-center">
        <p className="font-display uppercase text-2xl text-ink">No Entries on File</p>
        <p className="mt-3 font-serif italic text-ink-soft">{emptyMessage || 'No tournaments yet.'}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
      {tournaments.map((tournament) => (
        <TournamentCard key={tournament.id} tournament={tournament} />
      ))}
    </div>
  );
}
