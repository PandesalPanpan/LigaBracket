import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Select from '../ui/Select';
import { useTournamentActions } from '../../hooks/useTournament';
import { CreateTournamentInput } from '../../types/tournament';

const TEAM_LIMIT = 64;
const TEAM_MIN = 3;

export default function CreateTournamentForm() {
  const navigate = useNavigate();
  const { createTournament, loading } = useTournamentActions();
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [format, setFormat] = useState<CreateTournamentInput['format']>('single');
  const [seeding, setSeeding] = useState<CreateTournamentInput['seeding']>('random');
  const [teams, setTeams] = useState<string[]>(['', '', '', '']);
  const [error, setError] = useState<string | null>(null);

  const validateStepOne = () => {
    if (!name.trim()) return 'Tournament name is required.';
    return null;
  };

  const validateTeams = () => {
    const cleaned = teams.map((t) => t.trim()).filter(Boolean);
    if (cleaned.length < TEAM_MIN) return `Add at least ${TEAM_MIN} teams.`;
    if (cleaned.length > TEAM_LIMIT) return `Team limit is ${TEAM_LIMIT}.`;
    const unique = new Set(cleaned.map((t) => t.toLowerCase()));
    if (unique.size !== cleaned.length) return 'Team names must be unique.';
    if (cleaned.length !== teams.length) return 'Team names cannot be empty.';
    return null;
  };

  const handleNext = () => {
    const v = validateStepOne();
    if (v) { setError(v); return; }
    setError(null);
    setStep(2);
  };

  const handleAddTeam = () => {
    if (teams.length >= TEAM_LIMIT) return;
    setTeams((p) => [...p, '']);
  };

  const handleRemoveTeam = (index: number) => {
    if (teams.length <= TEAM_MIN) return;
    setTeams((p) => p.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async () => {
    const v = validateTeams();
    if (v) { setError(v); return; }

    const payload: CreateTournamentInput = {
      name: name.trim(),
      format,
      seeding,
      teams: teams.map((t) => t.trim()),
    };

    try {
      const tournament = await createTournament(payload);
      navigate(`/tournament/${tournament.id}`);
    } catch {
      setError('Failed to create tournament.');
    }
  };

  const cleanCount = teams.map((t) => t.trim()).filter(Boolean).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* Left: Section masthead and progress */}
      <aside className="lg:col-span-4 flex flex-col gap-6">
        <div className="triple-rule pb-5 pt-5">
          <p className="eyebrow mb-2">Section III</p>
          <h1 className="font-display uppercase text-5xl leading-[0.9]">
            File a <span className="italic font-serif font-light text-vermilion">New</span><br />Entry
          </h1>
          <p className="mt-3 font-serif italic text-ink-soft">
            Two short steps. Then the bracket prints itself.
          </p>
        </div>

        <ol className="flex flex-col">
          {[
            { n: '01', label: 'Identification', desc: 'Title and format of the tournament.' },
            { n: '02', label: 'The Roster', desc: 'Enter team names and seed order.' },
          ].map((s, i) => {
            const idx = i + 1;
            const active = step === idx;
            const done = step > idx;
            return (
              <li key={s.n} className="flex gap-4 py-4 border-b border-ink/30 last:border-none">
                <span className={`font-display text-3xl ${active ? 'text-vermilion' : done ? 'text-ink' : 'text-ink-faint'}`}>
                  {s.n}
                </span>
                <div>
                  <p className={`font-display uppercase tracking-cap text-sm ${active ? 'text-ink' : 'text-ink-soft'}`}>
                    {s.label}
                    {done ? <span className="ml-2 text-vermilion font-mono text-[10px]">&#10003; FILED</span> : null}
                  </p>
                  <p className="mt-1 font-serif italic text-sm text-ink-mute">{s.desc}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </aside>

      {/* Right: form panel */}
      <section className="lg:col-span-8 almanac-card p-8 relative">
        <div className="absolute top-4 right-4 font-mono text-[10px] uppercase tracking-wider2 text-ink-mute">
          Step {step} / 2
        </div>

        {error ? (
          <div className="mb-6 border border-vermilion bg-paper px-4 py-3 font-mono text-xs uppercase tracking-cap text-vermilion shadow-vermilion-sm">
            &#9888; {error}
          </div>
        ) : null}

        {step === 1 ? (
          <div className="grid gap-7">
            <div>
              <p className="eyebrow mb-2">Step One</p>
              <h2 className="font-display uppercase text-3xl">Identify the Tournament</h2>
            </div>
            <Input
              label="Tournament Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Barangay Basketball Cup 2026"
            />
            <div className="grid gap-6 md:grid-cols-2">
              <Select label="Format" value={format} onChange={(e) => setFormat(e.target.value as CreateTournamentInput['format'])}>
                <option value="single">Single Elimination</option>
                <option value="double">Double Elimination</option>
              </Select>
              <Select label="Seeding" value={seeding} onChange={(e) => setSeeding(e.target.value as CreateTournamentInput['seeding'])}>
                <option value="random">Random Draw</option>
                <option value="manual">Manual (Top to Bottom)</option>
              </Select>
            </div>
            <div className="flex items-center justify-end pt-2 border-t border-ink/30">
              <Button onClick={handleNext} variant="primary" size="lg">
                Continue &rarr; Roster
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <div className="flex items-end justify-between gap-4 flex-wrap">
              <div>
                <p className="eyebrow mb-2">Step Two</p>
                <h2 className="font-display uppercase text-3xl">The Roster</h2>
                <p className="mt-2 font-serif italic text-ink-soft text-sm">
                  {seeding === 'manual' ? 'Top of list = top seed.' : 'Order will be randomized when filed.'}
                </p>
              </div>
              <div className="text-right">
                <p className="eyebrow">Teams Filed</p>
                <p className="num font-display text-4xl text-ink leading-none">
                  {String(cleanCount).padStart(2, '0')}<span className="text-ink-faint">/{TEAM_LIMIT}</span>
                </p>
              </div>
            </div>

            <div className="grid gap-3">
              {teams.map((team, index) => (
                <div key={`team-${index}`} className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-ink text-paper font-display text-base">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <div className="flex-1">
                    <Input
                      value={team}
                      onChange={(e) =>
                        setTeams((p) => p.map((v, idx) => (idx === index ? e.target.value : v)))
                      }
                      placeholder={`Team ${index + 1} name`}
                    />
                  </div>
                  <button
                    onClick={() => handleRemoveTeam(index)}
                    disabled={teams.length <= TEAM_MIN}
                    aria-label="Remove team"
                    className="h-11 w-11 border border-ink bg-paper hover:bg-vermilion hover:text-paper hover:border-vermilion font-mono text-sm transition-base disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    &times;
                  </button>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/30 pt-5">
              <div className="flex gap-3">
                <Button variant="ghost" onClick={() => setStep(1)}>&larr; Back</Button>
                <Button variant="accent" onClick={handleAddTeam} disabled={teams.length >= TEAM_LIMIT}>
                  + Add Team
                </Button>
              </div>
              <Button onClick={handleSubmit} disabled={loading} variant="secondary" size="lg">
                {loading ? 'Filing...' : 'File & Generate Bracket'}
              </Button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
