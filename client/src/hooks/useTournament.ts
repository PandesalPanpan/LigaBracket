import { useCallback } from 'react';
import { api } from '../lib/api';
import { CreateTournamentInput, UpdateScoreInput } from '../types/tournament';
import { useTournamentStore } from '../store/tournamentStore';
import { saveEditToken } from '../lib/editTokens';

export function useTournamentActions() {
  const {
    setTournaments,
    setCurrentTournament,
    setLoading,
    setError,
    tournaments,
    currentTournament,
    loading,
    error,
  } = useTournamentStore();

  const fetchTournaments = useCallback(async () => {
    try {
      setLoading(true);
      const data = await api.getTournaments();
      setTournaments(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load tournaments');
    } finally {
      setLoading(false);
    }
  }, [setError, setLoading, setTournaments]);

  const fetchTournament = useCallback(
    async (id: string) => {
      try {
        setLoading(true);
        const data = await api.getTournament(id);
        setCurrentTournament(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load tournament');
      } finally {
        setLoading(false);
      }
    },
    [setCurrentTournament, setError, setLoading]
  );

  const createTournament = useCallback(
    async (input: CreateTournamentInput) => {
      try {
        setLoading(true);
        const data = await api.createTournament(input);
        if (data.editToken) saveEditToken(data.id, data.editToken);
        setCurrentTournament(data);
        setError(null);
        return data;
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to create tournament');
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [setCurrentTournament, setError, setLoading]
  );

  const deleteTournament = useCallback(
    async (id: string) => {
      try {
        setLoading(true);
        await api.deleteTournament(id);
        setTournaments(tournaments.filter((tournament) => tournament.id !== id));
        if (currentTournament?.id === id) {
          setCurrentTournament(null);
        }
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to delete tournament');
      } finally {
        setLoading(false);
      }
    },
    [currentTournament, setCurrentTournament, setError, setLoading, setTournaments, tournaments]
  );

  const updateScore = useCallback(
    async (matchId: string, input: UpdateScoreInput) => {
      if (!currentTournament) throw new Error('No current tournament');
      try {
        setLoading(true);
        const data = await api.updateScore(matchId, currentTournament.id, input);
        setCurrentTournament(data);
        setError(null);
        return data;
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to update score');
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [currentTournament, setCurrentTournament, setError, setLoading]
  );

  return {
    tournaments,
    currentTournament,
    loading,
    error,
    fetchTournaments,
    fetchTournament,
    createTournament,
    deleteTournament,
    updateScore,
  };
}
