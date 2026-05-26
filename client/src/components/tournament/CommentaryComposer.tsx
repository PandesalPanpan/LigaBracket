import { useState } from 'react';
import Button from '../ui/Button';
import { api } from '../../lib/api';

interface Props {
  slug: string;
  tournamentId: string;
}

export default function CommentaryComposer({ slug, tournamentId }: Props) {
  const [body, setBody] = useState('');
  const [author, setAuthor] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim()) return;
    setBusy(true);
    setErr(null);
    try {
      await api.postCommentary(slug, tournamentId, body.trim(), author.trim() || undefined);
      setBody('');
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="almanac-card p-5 flex flex-col gap-3">
      <p className="eyebrow text-vermilion">File a Dispatch</p>
      <input
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        placeholder="Byline (optional)"
        className="font-mono text-sm bg-paper border border-ink/30 px-3 py-2"
      />
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        maxLength={500}
        rows={3}
        placeholder="Final on Court 2 …"
        className="font-serif text-ink bg-paper border border-ink/30 px-3 py-2 resize-none"
      />
      {err && <p className="font-mono text-xs text-vermilion">{err}</p>}
      <Button
        type="submit"
        variant="primary"
        size="sm"
        disabled={busy || !body.trim()}
      >
        {busy ? 'Sending…' : 'Send dispatch'}
      </Button>
    </form>
  );
}
