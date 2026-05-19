import { create } from 'zustand';
import { Tournament, TournamentWithMatches } from '../types/tournament';

interface TournamentStore {
  tournaments: Tournament[];
  currentTournament: TournamentWithMatches | null;
  loading: boolean;
  error: string | null;

  setTournaments: (tournaments: Tournament[]) => void;
  setCurrentTournament: (tournament: TournamentWithMatches | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useTournamentStore = create<TournamentStore>((set) => ({
  tournaments: [],
  currentTournament: null,
  loading: false,
  error: null,

  setTournaments: (tournaments) => set({ tournaments }),
  setCurrentTournament: (tournament) => set({ currentTournament: tournament }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}));
