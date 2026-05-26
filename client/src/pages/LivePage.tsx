import { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../lib/api';
import type { TournamentWithMatches } from '../types/tournament';
import { useLiveTournament } from '../hooks/useLiveTournament';
import LiveMasthead from '../components/live/LiveMasthead';
import NowPlayingStrip from '../components/live/NowPlayingStrip';
import LiveBracketCanvas from '../components/live/LiveBracketCanvas';
import LiveTicker from '../components/live/LiveTicker';

export default function LivePage() {
  const { slug } = useParams();
  const [tournament, setTournament] = useState<TournamentWithMatches | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    api.getTournamentBySlug(slug).then(setTournament).catch((e) => setError(e.message));
  }, [slug]);

  const onEvent = useCallback((e: any) => {
    if (e.type === 'score' && e.payload?.id) setTournament(e.payload);
  }, []);
  useLiveTournament(tournament?.slug, onEvent);

  if (error) return <div className="font-serif italic text-ink-soft p-10">{error}</div>;
  if (!tournament) return <p className="font-mono text-sm uppercase tracking-widest text-ink-mute p-10">Pulling wire…</p>;

  return (
    <div className="bg-paper min-h-screen flex flex-col gap-8 px-4 md:px-8 pb-16">
      <LiveMasthead tournament={tournament} />
      <NowPlayingStrip tournament={tournament} />
      <LiveBracketCanvas tournament={tournament} />
      <LiveTicker tournament={tournament} />
    </div>
  );
}
