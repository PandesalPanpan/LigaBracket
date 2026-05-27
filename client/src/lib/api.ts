import type { Tournament, TournamentWithMatches, CreateTournamentInput, UpdateScoreInput, CommentaryEntry, Match } from '../types/tournament';
import { getEditToken } from './editTokens';

const API_URL = import.meta.env.VITE_API_URL || '/api';

async function request<T>(path: string, options: RequestInit & { editTokenFor?: string } = {}): Promise<T> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (options.editTokenFor) {
    const tok = getEditToken(options.editTokenFor);
    if (tok) headers['X-Edit-Token'] = tok;
  }
  const { editTokenFor: _e, ...rest } = options;
  const res = await fetch(`${API_URL}${path}`, { headers, ...rest });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || 'Request failed');
  }
  return res.json();
}

export const api = {
  getTournaments: () => request<Tournament[]>('/tournaments'),
  getTournament: (id: string) => request<TournamentWithMatches>(`/tournaments/${id}`),
  getTournamentBySlug: (slug: string) => request<TournamentWithMatches>(`/tournaments/by-slug/${slug}`),
  createTournament: (data: CreateTournamentInput) =>
    request<TournamentWithMatches>('/tournaments', { method: 'POST', body: JSON.stringify(data) }),
  deleteTournament: (id: string) =>
    request<{ success: boolean }>(`/tournaments/${id}`, { method: 'DELETE', editTokenFor: id }),
  updateScore: (matchId: string, tournamentId: string, data: UpdateScoreInput) =>
    request<TournamentWithMatches>(`/matches/${matchId}/score`, {
      method: 'PATCH',
      body: JSON.stringify(data),
      editTokenFor: tournamentId,
    }),
  listCommentary: (slug: string) => request<CommentaryEntry[]>(`/commentary/${slug}`),
  postCommentary: (slug: string, tournamentId: string, body: string, author?: string) =>
    request<CommentaryEntry>(`/commentary/${slug}`, {
      method: 'POST',
      body: JSON.stringify({ body, author }),
      editTokenFor: tournamentId,
    }),
  updateSchedule: (matchId: string, tournamentId: string, data: { court: string | null; scheduledAt: string | null }) =>
    request<Match>(`/matches/${matchId}/schedule`, {
      method: 'PATCH',
      body: JSON.stringify(data),
      editTokenFor: tournamentId,
    }),
  submitPrediction: (slug: string, body: { viewerToken: string; displayName: string; picks: Record<string, unknown> }) =>
    request<unknown>(`/predictions/${slug}`, { method: 'POST', body: JSON.stringify(body) }),
  getLeaderboard: (slug: string) =>
    request<Array<{ displayName: string; viewerToken: string; points: number; correct: number }>>(`/predictions/${slug}/leaderboard`),
};
