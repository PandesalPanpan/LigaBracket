import { useMemo, useRef, useState } from 'react';
import { Match, TournamentWithMatches } from '../../types/tournament';
import { useTournamentActions } from '../../hooks/useTournament';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Modal from '../ui/Modal';
import BracketExportControls from './BracketExportControls';
import SingleElimBracket from './SingleElimBracket';
import DoubleElimBracket from './DoubleElimBracket';

interface BracketViewProps {
  tournament: TournamentWithMatches;
  readOnly?: boolean;
}

export default function BracketView({ tournament, readOnly = false }: BracketViewProps) {
  const { updateScore, loading } = useTournamentActions();
  const bracketRef = useRef<HTMLDivElement>(null);
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [score1, setScore1] = useState('');
  const [score2, setScore2] = useState('');
  const [error, setError] = useState<string | null>(null);

  const tournamentMatches = useMemo(() => tournament.matches, [tournament.matches]);

  const handleMatchSelect = (match: Match) => {
    if (readOnly || match.status !== 'ready') return;
    setSelectedMatch(match);
    setScore1('');
    setScore2('');
    setError(null);
  };

  const handleSubmitScore = async () => {
    if (!selectedMatch) return;
    const s1 = Number(score1);
    const s2 = Number(score2);
    if (!Number.isInteger(s1) || !Number.isInteger(s2)) { setError('Scores must be integers.'); return; }
    if (s1 < 0 || s2 < 0) { setError('Scores must be non-negative.'); return; }
    if (s1 === s2) { setError('Scores cannot be tied. Settle it on the court.'); return; }

    try {
      await updateScore(selectedMatch.id, { score1: s1, score2: s2 });
      setSelectedMatch(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit score.');
    }
  };

  return (
    <section className="almanac-card p-6 relative">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-double border-ink pb-4">
        <div>
          <p className="eyebrow">The Bracket</p>
          <h2 className="font-display uppercase text-2xl mt-1">
            {tournament.format === 'single' ? 'Single Elimination Draw' : 'Double Elimination Draw'}
          </h2>
        </div>
        <BracketExportControls targetRef={bracketRef} filename={tournament.name} />
      </div>

      {!readOnly ? (
        <p className="mt-4 font-mono text-[10px] uppercase tracking-wider2 text-ink-mute">
          Tap any match marked <span className="text-vermilion">&#9656; READY</span> to record the score.
        </p>
      ) : null}

      <div className="mt-5 overflow-x-auto">
        <div
          ref={bracketRef}
          className="min-w-[820px] p-4 bg-paper border border-ink/20"
          style={{
            backgroundImage:
              'linear-gradient(90deg, rgba(20,17,13,0.04) 1px, transparent 1px), linear-gradient(0deg, rgba(20,17,13,0.04) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        >
          {tournament.format === 'single' ? (
            <SingleElimBracket matches={tournamentMatches} onSelectMatch={handleMatchSelect} />
          ) : (
            <DoubleElimBracket matches={tournamentMatches} onSelectMatch={handleMatchSelect} />
          )}
        </div>
      </div>

      {!readOnly ? (
        <Modal
          isOpen={!!selectedMatch}
          onClose={() => setSelectedMatch(null)}
          eyebrow="Match Report"
          title="Record the Score"
        >
          {selectedMatch ? (
            <div className="space-y-5">
              <div className="border border-ink">
                <div className="flex items-center justify-between border-b border-ink/40 px-4 py-3">
                  <span className="font-display uppercase text-lg">{selectedMatch.team1}</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider2 text-ink-mute">Side A</span>
                </div>
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="font-display uppercase text-lg">{selectedMatch.team2}</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider2 text-ink-mute">Side B</span>
                </div>
              </div>

              {error ? (
                <div className="border border-vermilion bg-paper px-3 py-2 font-mono text-xs uppercase tracking-cap text-vermilion">
                  {error}
                </div>
              ) : null}

              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="Score — Side A"
                  type="number"
                  min={0}
                  value={score1}
                  onChange={(e) => setScore1(e.target.value)}
                  placeholder="0"
                />
                <Input
                  label="Score — Side B"
                  type="number"
                  min={0}
                  value={score2}
                  onChange={(e) => setScore2(e.target.value)}
                  placeholder="0"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-ink/30">
                <Button variant="ghost" onClick={() => setSelectedMatch(null)}>Cancel</Button>
                <Button variant="secondary" onClick={handleSubmitScore} disabled={loading}>
                  {loading ? 'Filing...' : 'File Result'}
                </Button>
              </div>
            </div>
          ) : null}
        </Modal>
      ) : null}
    </section>
  );
}
