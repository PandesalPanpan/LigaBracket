import type { Tournament, TournamentWithMatches, CreateTournamentInput, UpdateScoreInput } from '../types/tournament';

const API_URL = import.meta.env.VITE_API_URL || '/api';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || 'Request failed');
  }
  return res.json();
}

export const api = {
  getTournaments: () => request<Tournament[]>('/tournaments'),
  getTournament: (id: string) => request<TournamentWithMatches>(`/tournaments/${id}`),
  createTournament: (data: CreateTournamentInput) =>
    request<TournamentWithMatches>('/tournaments', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  deleteTournament: (id: string) =>
    request<{ success: boolean }>(`/tournaments/${id}`, { method: 'DELETE' }),
  updateScore: (matchId: string, data: UpdateScoreInput) =>
    request<TournamentWithMatches>(`/matches/${matchId}/score`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
};
