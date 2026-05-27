import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import EmbedPage from '../EmbedPage';

vi.mock('../../lib/api', () => ({
  api: {
    getTournamentBySlug: vi.fn().mockResolvedValue({
      id:'t', name:'Embedded Cup', slug:'s', status:'in_progress',
      format:'single', seeding:'random', teams:['A','B','C','D'],
      createdAt:'', updatedAt:'', completedAt:null, winner:null, matches:[],
    }),
  },
}));

vi.mock('../../hooks/useLiveTournament', () => ({
  useLiveTournament: vi.fn(() => {}),
}));

describe('EmbedPage', () => {
  it('renders minimal chrome bracket', async () => {
    render(
      <MemoryRouter initialEntries={['/embed/s']}>
        <Routes><Route path="/embed/:slug" element={<EmbedPage />} /></Routes>
      </MemoryRouter>
    );
    await waitFor(() => expect(screen.getAllByText(/Embedded Cup/i).length).toBeGreaterThan(0));
    expect(screen.queryByText(/Wire Service/i)).not.toBeInTheDocument();
  });
});
