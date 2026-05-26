import { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import type { CommentaryEntry } from '../../types/tournament';

interface Props {
  slug: string;
  tournamentId: string;
  liveEntry: CommentaryEntry | null;
}

export default function CommentaryFeed({ slug, tournamentId: _tid, liveEntry }: Props) {
  const [entries, setEntries] = useState<CommentaryEntry[]>([]);

  useEffect(() => {
    api.listCommentary(slug).then(setEntries).catch(() => {});
  }, [slug]);

  useEffect(() => {
    if (liveEntry) {
      setEntries((prev) => [liveEntry, ...prev]);
    }
  }, [liveEntry]);

  return (
    <aside aria-label="Commentary" className="border-2 border-ink bg-paper-dim p-5 max-w-md">
      <p className="eyebrow text-vermilion mb-3">From the Press Box</p>
      {entries.length === 0 ? (
        <p className="font-serif italic text-ink-soft">No dispatches yet.</p>
      ) : (
        <ol className="flex flex-col gap-4">
          {entries.map((e) => (
            <li key={e.id} className="border-b border-ink/20 pb-3 last:border-b-0">
              <p className="font-mono text-[10px] uppercase tracking-widest text-ink-mute">
                {new Date(e.createdAt).toLocaleTimeString()} {e.author ? `· ${e.author}` : ''}
              </p>
              <p className="font-serif text-ink-soft mt-1">{e.body}</p>
            </li>
          ))}
        </ol>
      )}
    </aside>
  );
}
