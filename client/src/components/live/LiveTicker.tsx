import type { TournamentWithMatches } from '../../types/tournament';

export default function LiveTicker({ tournament }: { tournament: TournamentWithMatches }) {
  const completed = tournament.matches
    .filter(m => m.status === 'completed' && !m.isBye && m.winner)
    .slice(-12);

  if (completed.length === 0) return null;

  const items = completed.map(m => {
    const loser = m.winner === m.team1 ? m.team2 : m.team1;
    const ws = m.winner === m.team1 ? m.score1 : m.score2;
    const ls = m.winner === m.team1 ? m.score2 : m.score1;
    return `${m.winner} def. ${loser} ${ws}–${ls}`;
  });

  return (
    <section className="border-y-2 border-ink overflow-hidden bg-paper-dim" aria-label="Recent results">
      <div className="flex gap-10 whitespace-nowrap py-3 animate-marquee font-mono text-sm uppercase tracking-cap text-ink">
        {[...items, ...items].map((s, i) => (
          <span key={i} className="px-3">★ {s}</span>
        ))}
      </div>
    </section>
  );
}
