import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import LivePage from '../LivePage';

vi.mock('../../lib/api', () => ({
  api: {
    getTournamentBySlug: vi.fn().mockResolvedValue({
      id: 't1',
      name: 'Spring Open',
      slug: 'abc',
      status: 'in_progress',
      format: 'single',
      seeding: 'random',
      teams: ['A', 'B', 'C', 'D'],
      createdAt: '',
      updatedAt: '',
      completedAt: null,
      winner: null,
      matches: [],
    }),
    listCommentary: vi.fn().mockResolvedValue([]),
    getLeaderboard: vi.fn().mockResolvedValue([]),
  },
}));

vi.mock('../../hooks/useLiveTournament', () => ({
  useLiveTournament: vi.fn(() => {}),
}));

describe('LivePage', () => {
  it('renders tournament name from slug', async () => {
    render(
      <MemoryRouter initialEntries={['/live/abc']}>
        <Routes>
          <Route path="/live/:slug" element={<LivePage />} />
        </Routes>
      </MemoryRouter>
    );
    await waitFor(() => expect(screen.getAllByText(/Spring Open/i).length).toBeGreaterThan(0));
  });
});
