import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import CommentaryFeed from '../CommentaryFeed';

vi.mock('../../../lib/api', () => ({
  api: { listCommentary: vi.fn().mockResolvedValue([
    { id:'c1', tournamentId:'t', author:'Desk', body:'Final on Court 2', createdAt:'2026-05-26T12:00:00Z' },
  ]) },
}));

describe('CommentaryFeed', () => {
  it('renders entries from initial load', async () => {
    render(<CommentaryFeed slug="s" tournamentId="t" liveEntry={null} />);
    expect(await screen.findByText(/Final on Court 2/i)).toBeInTheDocument();
  });
});
