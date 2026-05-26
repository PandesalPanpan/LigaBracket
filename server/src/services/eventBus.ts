export type BusEvent =
  | { type: 'score'; tournamentId: string; matchId: string; payload: unknown }
  | { type: 'tournament-complete'; tournamentId: string; winner: string }
  | { type: 'commentary'; tournamentId: string; payload: unknown }
  | { type: 'match-scheduled'; tournamentId: string; matchId: string; payload: unknown }
  | { type: 'leaderboard'; tournamentId: string; payload: unknown };

type Listener = (e: BusEvent) => void;

class EventBus {
  private listeners = new Map<string, Set<Listener>>();

  subscribe(tournamentId: string, fn: Listener): () => void {
    if (!this.listeners.has(tournamentId)) this.listeners.set(tournamentId, new Set());
    this.listeners.get(tournamentId)!.add(fn);
    return () => {
      const set = this.listeners.get(tournamentId);
      set?.delete(fn);
      if (set && set.size === 0) this.listeners.delete(tournamentId);
    };
  }

  publish(tournamentId: string, event: BusEvent): void {
    const set = this.listeners.get(tournamentId);
    if (!set) return;
    for (const fn of set) {
      try { fn(event); } catch (err) { console.error('eventBus listener error', err); }
    }
  }

  subscriberCount(tournamentId: string): number {
    return this.listeners.get(tournamentId)?.size ?? 0;
  }
}

export const eventBus = new EventBus();
