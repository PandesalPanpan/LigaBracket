import { describe, it, expect } from 'vitest';
import { renderOg } from '../ogRenderer';

describe('renderOg', () => {
  it('produces an SVG string of the right dimensions including tournament name', () => {
    const svg = renderOg({
      name: 'Spring Open',
      teamsCount: 16,
      status: 'in_progress',
      winner: null,
      format: 'single',
    });
    expect(svg.startsWith('<svg')).toBe(true);
    expect(svg).toMatch(/width="1200"/);
    expect(svg).toMatch(/height="630"/);
    expect(svg).toContain('Spring Open');
    expect(svg).toMatch(/LIVE/);
  });

  it('shows FINAL and winner when completed', () => {
    const svg = renderOg({ name:'X', teamsCount:8, status:'completed', winner:'A', format:'double' });
    expect(svg).toContain('FINAL');
    expect(svg).toContain('A');
  });
});
