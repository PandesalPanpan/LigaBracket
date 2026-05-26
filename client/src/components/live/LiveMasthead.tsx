import type { TournamentWithMatches } from '../../types/tournament';

export default function LiveMasthead({ tournament }: { tournament: TournamentWithMatches }) {
  return (
    <header className="pt-6">
      <p className="eyebrow text-vermilion">Live Wire</p>
      <h1 className="font-display uppercase text-5xl md:text-7xl text-ink leading-none mt-2">
        {tournament.name}
      </h1>
    </header>
  );
}
