import type { TournamentWithMatches, Match } from '../../types/tournament';

interface Props { tournament: TournamentWithMatches; }

function MatchCard({ match }: { match: Match }) {
  return (
    <article className="border-2 border-ink bg-paper shadow-ink-sm px-4 py-3 min-w-[220px]">
      <p className="eyebrow text-ink-mute">Round {match.round} · {match.bracketType === 'losers' ? 'Lower' : 'Upper'}</p>
      <div className="mt-1 grid grid-cols-[1fr_auto] gap-x-3 font-display uppercase text-lg">
        <span>{match.team1 ?? '—'}</span>
        <span className="font-mono text-ink-mute">{match.score1 ?? ''}</span>
        <span>{match.team2 ?? '—'}</span>
        <span className="font-mono text-ink-mute">{match.score2 ?? ''}</span>
      </div>
      {(match.court || match.scheduledAt) && (
        <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-vermilion">
          {match.court ?? ''}
          {match.court && match.scheduledAt ? ' · ' : ''}
          {match.scheduledAt ? new Date(match.scheduledAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
        </p>
      )}
    </article>
  );
}

export default function NowPlayingStrip({ tournament }: Props) {
  const ready = tournament.matches.filter(m => m.status === 'ready');
  return (
    <section aria-label="Now playing">
      <p className="eyebrow text-vermilion mb-3">Now Playing</p>
      {ready.length === 0 ? (
        <p className="font-serif italic text-ink-soft">No matches on deck.</p>
      ) : (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {ready.map(m => <MatchCard key={m.id} match={m} />)}
        </div>
      )}
    </section>
  );
}
