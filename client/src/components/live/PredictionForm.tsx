import { useState } from 'react';
import Button from '../ui/Button';
import { api } from '../../lib/api';
import { getViewerToken } from '../../lib/viewerToken';
import type { TournamentWithMatches } from '../../types/tournament';

interface Props { tournament: TournamentWithMatches; onSubmitted: () => void; }

export default function PredictionForm({ tournament, onSubmitted }: Props) {
  const [name, setName] = useState('');
  const [champion, setChampion] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !champion) return;
    setBusy(true); setErr(null);
    try {
      await api.submitPrediction(tournament.slug, {
        viewerToken: getViewerToken(),
        displayName: name.trim(),
        picks: { champion },
      });
      onSubmitted();
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Failed');
    } finally { setBusy(false); }
  };

  return (
    <form onSubmit={submit} className="almanac-card p-6 flex flex-col gap-4 max-w-lg">
      <p className="eyebrow text-vermilion">Reader Picks</p>
      <h2 className="font-display uppercase text-3xl text-ink">Make your call</h2>
      <label className="flex flex-col gap-1">
        <span className="eyebrow text-ink-mute">Your byline</span>
        <input value={name} onChange={e => setName(e.target.value)} maxLength={40} className="font-mono text-sm bg-paper border border-ink/30 px-3 py-2" />
      </label>
      <fieldset className="flex flex-col gap-2">
        <legend className="eyebrow text-ink-mute">Pick the champion</legend>
        {tournament.teams.map(t => (
          <label key={t} className="flex items-center gap-2 font-serif text-ink">
            <input type="radio" name="champion" value={t} checked={champion === t} onChange={() => setChampion(t)} />
            {t}
          </label>
        ))}
      </fieldset>
      {err && <p className="font-mono text-xs text-vermilion">{err}</p>}
      <Button type="submit" variant="primary" disabled={busy || !name.trim() || !champion}>
        {busy ? 'Submitting…' : 'Submit pick'}
      </Button>
    </form>
  );
}
