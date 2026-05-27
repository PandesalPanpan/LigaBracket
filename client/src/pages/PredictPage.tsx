import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../lib/api';
import type { TournamentWithMatches } from '../types/tournament';
import PredictionForm from '../components/live/PredictionForm';

export default function PredictPage() {
  const { slug } = useParams();
  const [tournament, setTournament] = useState<TournamentWithMatches | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => { if (slug) api.getTournamentBySlug(slug).then(setTournament); }, [slug]);

  if (!tournament) return <p className="p-10 font-mono text-sm uppercase tracking-cap text-ink-mute">Pulling wire…</p>;
  if (tournament.status !== 'pending') return (
    <div className="p-10 max-w-lg">
      <p className="eyebrow text-vermilion">Picks Closed</p>
      <p className="mt-2 font-serif italic text-ink-soft">First whistle has blown. Head to the <Link to={`/live/${slug}`} className="underline">broadcast</Link> for standings.</p>
    </div>
  );

  return (
    <div className="p-6 md:p-10 flex flex-col gap-6">
      <header>
        <p className="eyebrow text-vermilion">Reader's Edition</p>
        <h1 className="font-display uppercase text-4xl text-ink">{tournament.name} · Pick'em</h1>
      </header>
      {done ? (
        <p className="font-serif italic text-ink-soft">Pick recorded. Watch live at <Link to={`/live/${slug}`} className="underline text-vermilion">/live/{slug}</Link>.</p>
      ) : (
        <PredictionForm tournament={tournament} onSubmitted={() => setDone(true)} />
      )}
    </div>
  );
}
