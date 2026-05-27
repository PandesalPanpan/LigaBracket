import { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../lib/api';
import { useLiveTournament } from '../hooks/useLiveTournament';
import LiveBracketCanvas from '../components/live/LiveBracketCanvas';
import type { TournamentWithMatches } from '../types/tournament';

export default function EmbedPage() {
  const { slug } = useParams();
  const [tournament, setTournament] = useState<TournamentWithMatches | null>(null);
  useEffect(() => { if (slug) api.getTournamentBySlug(slug).then(setTournament); }, [slug]);
  const onEvent = useCallback((e: any) => {
    if (e.type === 'score' && e.payload?.id) setTournament(e.payload);
  }, []);
  useLiveTournament(tournament?.slug, onEvent);

  if (!tournament) return null;

  return (
    <div className="bg-paper p-4 min-h-screen">
      <h1 className="font-display uppercase text-2xl text-ink">{tournament.name}</h1>
      <LiveBracketCanvas tournament={tournament} />
      <p className="mt-2 font-mono text-[10px] uppercase tracking-cap text-ink-mute">via LigaBracket</p>
    </div>
  );
}
