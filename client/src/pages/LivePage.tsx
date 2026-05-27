import { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../lib/api';
import type { TournamentWithMatches, CommentaryEntry } from '../types/tournament';
import { useLiveTournament } from '../hooks/useLiveTournament';
import LiveMasthead from '../components/live/LiveMasthead';
import NowPlayingStrip from '../components/live/NowPlayingStrip';
import LiveBracketCanvas from '../components/live/LiveBracketCanvas';
import LiveTicker from '../components/live/LiveTicker';
import CommentaryFeed from '../components/live/CommentaryFeed';

export default function LivePage() {
  const { slug } = useParams();
  const [tournament, setTournament] = useState<TournamentWithMatches | null>(null);
  const [liveCommentary, setLiveCommentary] = useState<CommentaryEntry | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    api.getTournamentBySlug(slug).then(setTournament).catch((e) => setError(e.message));
  }, [slug]);

  const onEvent = useCallback((e: any) => {
    if (e.type === 'score' && e.payload?.id) setTournament(e.payload);
    if (e.type === 'commentary' && e.payload) setLiveCommentary(e.payload as CommentaryEntry);
    if (e.type === 'match-scheduled' && e.payload) {
      const updatedMatch = e.payload as any;
      setTournament(prev => prev ? ({
        ...prev,
        matches: prev.matches.map(m => m.id === updatedMatch.id ? updatedMatch : m),
      }) : prev);
    }
  }, []);
  useLiveTournament(tournament?.slug, onEvent);

  if (error) return <div className="font-serif italic text-ink-soft p-10">{error}</div>;
  if (!tournament) return <p className="font-mono text-sm uppercase tracking-widest text-ink-mute p-10">Pulling wire…</p>;

  return (
    <div className="bg-paper min-h-screen flex flex-col gap-8 px-4 md:px-8 pb-16">
      <LiveMasthead tournament={tournament} />
      <NowPlayingStrip tournament={tournament} />
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1">
          <LiveBracketCanvas tournament={tournament} />
        </div>
        <div className="lg:w-64">
          <CommentaryFeed slug={tournament.slug} tournamentId={tournament.id} liveEntry={liveCommentary} />
        </div>
      </div>
      <LiveTicker tournament={tournament} />
    </div>
  );
}
