import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import ShareCard from '../components/tournament/ShareCard';
import CommentaryComposer from '../components/tournament/CommentaryComposer';
import ScheduleEditor from '../components/tournament/ScheduleEditor';
import TournamentDetail from '../components/tournament/TournamentDetail';
import { useTournamentActions } from '../hooks/useTournament';
import { useLiveTournament } from '../hooks/useLiveTournament';
import { useTournamentStore } from '../store/tournamentStore';

export default function BracketPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentTournament, fetchTournament, deleteTournament, loading, error } = useTournamentActions();
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    if (id) fetchTournament(id);
  }, [fetchTournament, id]);

  const setCurrentTournament = useTournamentStore((s) => s.setCurrentTournament);
  const onLiveEvent = useCallback((e: any) => {
    if (e.type === 'score' && e.payload?.id) {
      setCurrentTournament(e.payload);
    }
    if (e.type === 'match-scheduled' && e.payload?.id) {
      const updated = e.payload;
      const current = useTournamentStore.getState().currentTournament;
      if (current) {
        setCurrentTournament({
          ...current,
          matches: current.matches.map(m => m.id === updated.id ? updated : m),
        });
      }
    }
  }, [setCurrentTournament]);

  const applyMatchUpdate = useCallback((updated: any) => {
    const current = useTournamentStore.getState().currentTournament;
    if (!current) return;
    setCurrentTournament({
      ...current,
      matches: current.matches.map(m => m.id === updated.id ? updated : m),
    });
  }, [setCurrentTournament]);
  useLiveTournament(currentTournament?.slug, onLiveEvent);

  const winnerBanner = useMemo(() => {
    if (!currentTournament || currentTournament.status !== 'completed' || !currentTournament.winner) return null;
    return (
      <div className="relative border-y-4 border-double border-vermilion bg-paper-dim py-6 px-6 overflow-hidden">
        <div className="flex items-center justify-between gap-6 flex-wrap">
          <div>
            <p className="eyebrow text-vermilion">Champion Crowned</p>
            <p className="font-display uppercase text-5xl text-ink leading-none mt-2">
              {currentTournament.winner}
            </p>
            <p className="mt-2 font-serif italic text-ink-soft">
              Filed as final &middot; tournament closed on the books.
            </p>
          </div>
          <div className="stamp-badge animate-stamp text-base">Champion</div>
        </div>
      </div>
    );
  }, [currentTournament]);

  const handleDelete = async () => {
    if (!id) return;
    await deleteTournament(id);
    navigate('/dashboard');
  };

  if (!currentTournament && loading) {
    return <p className="font-mono text-sm uppercase tracking-cap text-ink-mute">Loading bracket...</p>;
  }

  if (!currentTournament) {
    return (
      <div className="almanac-card p-10 text-center">
        <p className="font-display uppercase text-2xl">Entry Not Found</p>
        <p className="mt-2 font-serif italic text-ink-soft">{error || 'Tournament not on file.'}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link to="/dashboard" className="font-mono text-[11px] uppercase tracking-cap text-ink hover:text-vermilion transition-base">
          &larr; Back to Tournaments
        </Link>
        <Button variant="danger" size="sm" onClick={() => setConfirmOpen(true)}>
          Delete Entry
        </Button>
      </div>

      {winnerBanner}

      {currentTournament.slug && (
        <>
          <CommentaryComposer slug={currentTournament.slug} tournamentId={currentTournament.id} />
          <ShareCard slug={currentTournament.slug} tournamentName={currentTournament.name} />
        </>
      )}

      {currentTournament.matches.some(m => m.status === 'ready') && (
        <section className="almanac-card p-4 md:p-6">
          <p className="eyebrow text-vermilion mb-3">Schedule On-Deck Matches</p>
          <div className="flex flex-col gap-3">
            {currentTournament.matches.filter(m => m.status === 'ready').map(m => (
              <div key={m.id} className="flex flex-col md:flex-row md:items-end gap-3">
                <p className="font-mono text-xs uppercase tracking-cap text-ink-mute md:min-w-[180px]">
                  R{m.round} · {m.team1 ?? '—'} vs {m.team2 ?? '—'}
                </p>
                <ScheduleEditor match={m} tournamentId={currentTournament.id} onUpdated={applyMatchUpdate} />
              </div>
            ))}
          </div>
        </section>
      )}

      <TournamentDetail tournament={currentTournament} />

      <Modal isOpen={confirmOpen} onClose={() => setConfirmOpen(false)} eyebrow="Confirm" title="Delete this Entry?">
        <p className="font-serif text-ink-soft">
          This permanently removes the tournament and all its matches from the almanac. The action cannot be undone.
        </p>
        <div className="mt-6 flex items-center justify-end gap-3 pt-4 border-t border-ink/30">
          <Button variant="ghost" onClick={() => setConfirmOpen(false)}>Cancel</Button>
          <Button variant="danger" onClick={handleDelete}>Delete Forever</Button>
        </div>
      </Modal>
    </div>
  );
}
