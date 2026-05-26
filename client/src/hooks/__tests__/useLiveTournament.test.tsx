import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { useLiveTournament } from '../useLiveTournament';

class MockEventSource {
  static instances: MockEventSource[] = [];
  url: string;
  listeners: Record<string, Array<(e: MessageEvent) => void>> = {};
  readyState = 0;
  constructor(url: string) { this.url = url; MockEventSource.instances.push(this); this.readyState = 1; }
  addEventListener(type: string, fn: any) { (this.listeners[type] ||= []).push(fn); }
  close() { this.readyState = 2; }
  fire(type: string, data: any) {
    const ev = new MessageEvent(type, { data: JSON.stringify(data) });
    (this.listeners[type] || []).forEach(f => f(ev));
  }
}

describe('useLiveTournament', () => {
  beforeEach(() => {
    (globalThis as any).EventSource = MockEventSource;
    MockEventSource.instances = [];
  });
  afterEach(() => {
    delete (globalThis as any).EventSource;
  });

  it('connects to /api/events/:slug and applies score events', () => {
    const onEvent = vi.fn();
    renderHook(() => useLiveTournament('my-slug', onEvent));
    expect(MockEventSource.instances[0].url).toContain('/api/events/my-slug');
    act(() => {
      MockEventSource.instances[0].fire('score', { type: 'score', tournamentId: 't', matchId: 'm', payload: {} });
    });
    expect(onEvent).toHaveBeenCalledWith(expect.objectContaining({ type: 'score' }));
  });
});
