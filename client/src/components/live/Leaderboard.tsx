import { useEffect, useState } from 'react';
import { api } from '../../lib/api';

interface Entry { displayName: string; viewerToken: string; points: number; correct: number; }
interface Props { slug: string; liveBoard: Entry[] | null; }

export default function Leaderboard({ slug, liveBoard }: Props) {
  const [board, setBoard] = useState<Entry[]>([]);
  useEffect(() => { api.getLeaderboard(slug).then(setBoard).catch(() => {}); }, [slug]);
  useEffect(() => { if (liveBoard) setBoard(liveBoard); }, [liveBoard]);

  return (
    <section className="border-2 border-ink bg-paper p-5 max-w-md">
      <p className="eyebrow text-vermilion mb-3">Pick'em Standings</p>
      {board.length === 0 ? (
        <p className="font-serif italic text-ink-soft">No picks filed yet.</p>
      ) : (
        <ol className="flex flex-col">
          {board.slice(0, 20).map((e, i) => (
            <li key={e.viewerToken} className="flex items-baseline justify-between gap-3 py-2 border-b border-ink/15 last:border-b-0">
              <span className="font-mono text-[11px] uppercase tracking-cap text-ink-mute w-6">{i + 1}.</span>
              <span className="font-display uppercase text-lg text-ink flex-1 truncate">{e.displayName}</span>
              <span className="font-mono text-sm text-vermilion">{e.points} pts</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
