import { useEffect } from 'react';

type BusEvent = { type: string; tournamentId: string; [k: string]: unknown };

export function useLiveTournament(slug: string | undefined, onEvent: (e: BusEvent) => void): void {
  useEffect(() => {
    if (!slug) return;
    const API_URL = import.meta.env.VITE_API_URL || '/api';
    const es = new EventSource(`${API_URL}/events/${slug}`);
    const types = ['score', 'tournament-complete', 'commentary', 'match-scheduled', 'leaderboard'];
    const handler = (e: MessageEvent) => {
      try { onEvent(JSON.parse(e.data)); } catch { /* ignore */ }
    };
    for (const t of types) es.addEventListener(t, handler as EventListener);
    return () => es.close();
  }, [slug, onEvent]);
}
