import { describe, it, expect } from 'vitest';
import { eventBus, BusEvent } from '../eventBus';

describe('eventBus', () => {
  it('delivers events to subscribers of matching tournament', () => {
    const seen: BusEvent[] = [];
    const unsub = eventBus.subscribe('tour-1', (e) => seen.push(e));
    eventBus.publish('tour-1', { type: 'score', matchId: 'm1', tournamentId: 'tour-1', payload: { score1: 21, score2: 18 } } as any);
    eventBus.publish('tour-2', { type: 'score', matchId: 'm2', tournamentId: 'tour-2', payload: { score1: 1, score2: 0 } } as any);
    expect(seen).toHaveLength(1);
    expect(seen[0].type).toBe('score');
    unsub();
    eventBus.publish('tour-1', { type: 'score', matchId: 'm3', tournamentId: 'tour-1', payload: {} } as any);
    expect(seen).toHaveLength(1);
  });
});
