import type { TournamentWithMatches } from '../../types/tournament';
import TournamentDetail from '../tournament/TournamentDetail';

export default function LiveBracketCanvas({ tournament }: { tournament: TournamentWithMatches }) {
  return (
    <section role="region" aria-label="Bracket" className="bg-paper">
      <TournamentDetail tournament={tournament} readOnly />
    </section>
  );
}
