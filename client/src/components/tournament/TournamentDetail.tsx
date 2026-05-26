import { TournamentWithMatches } from '../../types/tournament';
import BracketView from '../bracket/BracketView';

interface TournamentDetailProps {
  tournament: TournamentWithMatches;
  readOnly?: boolean;
}

const formatLabel: Record<TournamentWithMatches['format'], string> = {
  single: 'Single Elimination',
  double: 'Double Elimination',
};

const statusLabel: Record<TournamentWithMatches['status'], string> = {
  pending: 'Pending',
  in_progress: 'Live',
  completed: 'Final',
};

export default function TournamentDetail({ tournament, readOnly = false }: TournamentDetailProps) {
  const totalMatches = tournament.matches.length;
  const playedMatches = tournament.matches.filter((m) => m.status === 'completed').length;

  return (
    <div className="flex flex-col gap-8">
      {/* Masthead block — the tournament's "front page" */}
      <header className="border-y-2 border-double border-ink py-6">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div>
            <p className="eyebrow mb-2">{formatLabel[tournament.format]} &middot; {statusLabel[tournament.status]}</p>
            <h1 className="font-display uppercase leading-[0.9]" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
              {tournament.name}
            </h1>
          </div>
          <dl className="grid grid-cols-3 gap-x-8 gap-y-1 text-right">
            <div>
              <dt className="eyebrow">Teams</dt>
              <dd className="num font-display text-3xl">{String(tournament.teams.length).padStart(2, '0')}</dd>
            </div>
            <div>
              <dt className="eyebrow">Played</dt>
              <dd className="num font-display text-3xl">{String(playedMatches).padStart(2, '0')}</dd>
            </div>
            <div>
              <dt className="eyebrow">Matches</dt>
              <dd className="num font-display text-3xl">{String(totalMatches).padStart(2, '0')}</dd>
            </div>
          </dl>
        </div>
      </header>

      <BracketView tournament={tournament} readOnly={readOnly} />
    </div>
  );
}
