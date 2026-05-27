import { useState } from 'react';
import Button from '../ui/Button';
import { api } from '../../lib/api';
import type { Match } from '../../types/tournament';

interface Props { match: Match; tournamentId: string; onUpdated: (m: Match) => void; }

export default function ScheduleEditor({ match, tournamentId, onUpdated }: Props) {
  const [court, setCourt] = useState(match.court ?? '');
  const initialDt = match.scheduledAt ? new Date(match.scheduledAt).toISOString().slice(0,16) : '';
  const [dt, setDt] = useState(initialDt);
  const [busy, setBusy] = useState(false);

  const save = async () => {
    setBusy(true);
    try {
      const updated = await api.updateSchedule(match.id, tournamentId, {
        court: court.trim() || null,
        scheduledAt: dt ? new Date(dt).toISOString() : null,
      });
      onUpdated(updated);
    } finally { setBusy(false); }
  };

  return (
    <div className="flex flex-wrap items-end gap-3 border border-ink/30 p-3 bg-paper-dim">
      <label className="flex flex-col gap-1">
        <span className="eyebrow text-ink-mute">Court</span>
        <input value={court} onChange={e => setCourt(e.target.value)} placeholder="Court 2" className="font-mono text-sm bg-paper border border-ink/30 px-2 py-1" />
      </label>
      <label className="flex flex-col gap-1">
        <span className="eyebrow text-ink-mute">Scheduled</span>
        <input type="datetime-local" value={dt} onChange={e => setDt(e.target.value)} className="font-mono text-sm bg-paper border border-ink/30 px-2 py-1" />
      </label>
      <Button size="sm" variant="primary" onClick={save} disabled={busy}>{busy ? 'Saving…' : 'Save'}</Button>
    </div>
  );
}
