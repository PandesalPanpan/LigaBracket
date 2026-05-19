import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import { useTournamentActions } from '../hooks/useTournament';

const MARQUEE_WORDS = [
  'CHAMPIONS CROWNED',
  'BRACKETS PRINTED',
  'SCORES FINAL',
  'NO TIES ACCEPTED',
  'EXTRA INNINGS',
  'OFFICIAL ENTRY',
  'WINNER ADVANCES',
  'KING OF THE COURT',
];

function StatRow({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-baseline justify-between border-b border-ink/30 py-3 last:border-none">
      <span className="eyebrow">{label}</span>
      <span className={`num text-2xl font-bold ${accent ? 'text-vermilion' : 'text-ink'}`}>{value}</span>
    </div>
  );
}

function FeatureColumn({
  numeral,
  title,
  body,
}: {
  numeral: string;
  title: string;
  body: string;
}) {
  return (
    <article className="flex flex-col border-l border-ink/40 pl-5 first:border-none first:pl-0">
      <span className="font-display text-5xl text-vermilion leading-none">{numeral}</span>
      <h3 className="mt-3 font-display text-base uppercase tracking-cap">{title}</h3>
      <p className="mt-2 font-serif text-[15px] leading-relaxed text-ink-soft">{body}</p>
    </article>
  );
}

export default function HomePage() {
  const { tournaments, fetchTournaments } = useTournamentActions();

  useEffect(() => {
    fetchTournaments();
  }, [fetchTournaments]);

  const completed = tournaments.filter((t) => t.status === 'completed').length;
  const live = tournaments.filter((t) => t.status === 'in_progress').length;

  return (
    <div className="flex flex-col">
      {/* ============================================
          MASTHEAD HERO — newspaper front page
          ============================================ */}
      <section className="border-b-4 border-double border-ink bg-paper relative overflow-hidden">
        <div className="mx-auto max-w-[1240px] px-6 pt-10 pb-6">
          {/* Tabloid date strip */}
          <div className="triple-rule pb-3 pt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider2 text-ink-mute">
            <span>The Tournament Almanac</span>
            <span>Edition &mdash; Bracketed &amp; Bound</span>
            <span>Price: One Coin</span>
          </div>

          {/* Giant masthead title */}
          <div className="mt-8 grid grid-cols-12 gap-6 items-end">
            <div className="col-span-12 lg:col-span-9">
              <p className="eyebrow mb-4">Established for The Obsessed</p>
              <h1 className="font-display uppercase leading-[0.82] tracking-tight text-ink"
                  style={{ fontSize: 'clamp(3.5rem, 10vw, 9rem)' }}>
                Bracket<span className="text-vermilion">.</span><br />
                Score<span className="text-vermilion">.</span><br />
                <span className="italic font-serif font-light normal-case text-ink-soft">Crown the </span>
                <span className="italic font-serif font-light normal-case underline-vermilion">champion</span>
                <span className="text-vermilion">.</span>
              </h1>
            </div>

            {/* Right rail — the "stats column" */}
            <aside className="col-span-12 lg:col-span-3 border-l-0 lg:border-l border-ink lg:pl-6">
              <p className="eyebrow mb-3">By the Numbers</p>
              <StatRow label="Tournaments" value={String(tournaments.length).padStart(2, '0')} />
              <StatRow label="Live" value={String(live).padStart(2, '0')} accent />
              <StatRow label="Archived" value={String(completed).padStart(2, '0')} />
              <StatRow label="Formats" value="02" />
            </aside>
          </div>

          {/* Lede paragraph */}
          <div className="mt-10 grid grid-cols-12 gap-8">
            <p className="col-span-12 md:col-span-7 font-serif text-[18px] leading-[1.55] text-ink-soft drop-cap">
              An honest tool for the people who actually run the games — barangay leagues, office throwdowns,
              chess clubs, fighting-game circuits, weekend warriors. Build a bracket in under a minute. Enter
              scores. Watch winners advance. Print the finished sheet. No accounts. No clutter. No nonsense.
            </p>
            <div className="col-span-12 md:col-span-5 flex flex-col gap-4 md:items-end justify-end">
              <Link to="/create">
                <Button size="lg" variant="secondary" className="w-full md:w-auto">
                  Start a Tournament &nbsp;&rarr;
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button size="lg" variant="accent" className="w-full md:w-auto">
                  Browse the Almanac
                </Button>
              </Link>
              <span className="font-mono text-[10px] uppercase tracking-wider2 text-ink-mute">
                Free &middot; No login &middot; Print-ready
              </span>
            </div>
          </div>
        </div>

        {/* Marquee strip */}
        <div className="border-t border-b border-ink bg-paper-dim overflow-hidden">
          <div className="flex whitespace-nowrap animate-marquee py-2">
            {[...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS].map((w, i) => (
              <span key={i} className="font-display text-sm uppercase tracking-cap mx-8 inline-flex items-center gap-8">
                {w}
                <span className="text-vermilion">&#10070;</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          PREVIEW SHEET — mock bracket as illustration
          ============================================ */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1240px] px-6 py-20">
          <div className="grid grid-cols-12 gap-10 items-start">
            <div className="col-span-12 lg:col-span-5">
              <p className="eyebrow">Specimen Page</p>
              <h2 className="mt-3 font-display uppercase text-5xl leading-[0.9]">
                A bracket that <span className="italic font-serif font-light text-vermilion">prints</span> like a fight card.
              </h2>
              <p className="mt-6 font-serif text-[17px] leading-relaxed text-ink-soft">
                Every match laid out with the gravity of a championship poster. Winners marked in
                vermilion. Scores set in tabular numerals so columns line up like a ledger. Export
                the sheet to PNG or PDF when the dust settles &mdash; ready for the wall, the
                clipboard, or the group chat.
              </p>
              <ul className="mt-7 space-y-3 font-serif text-[15px]">
                {[
                  'Auto-advancement of winners through every round.',
                  'Single and double-elimination, including grand finals.',
                  'BYE handling for odd team counts up to 64.',
                  'Random or manual seeding, your call.',
                ].map((line, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="num text-vermilion font-bold">{String(i + 1).padStart(2, '0')}</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specimen bracket SVG card */}
            <div className="col-span-12 lg:col-span-7">
              <div className="almanac-card p-6 relative">
                <div className="flex items-baseline justify-between border-b-2 border-ink pb-3 mb-5">
                  <span className="eyebrow">Specimen &mdash; Single Elimination</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider2 text-ink-mute">Round of 8</span>
                </div>
                <SpecimenBracket />
                <div className="absolute -top-4 -right-4 stamp-badge animate-stamp">Sample</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          HOW IT WORKS — 4 columns
          ============================================ */}
      <section className="bg-paper-dim border-y-2 border-ink">
        <div className="mx-auto max-w-[1240px] px-6 py-20">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <h2 className="font-display uppercase text-5xl leading-none">The Procedure</h2>
            <p className="font-serif italic text-ink-soft text-lg max-w-sm">
              Four steps from empty page to crowned champion. No tutorials required.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureColumn
              numeral="01"
              title="Name & Format"
              body="Title the tournament. Single or double elimination — the rest is automatic."
            />
            <FeatureColumn
              numeral="02"
              title="Enter the Roster"
              body="Three teams or sixty-four. Type them in. Seed them by hand or roll the dice."
            />
            <FeatureColumn
              numeral="03"
              title="Score the Matches"
              body="Tap a ready match. Drop in the score. Winners advance instantly — losers slide to the consolation bracket if applicable."
            />
            <FeatureColumn
              numeral="04"
              title="Print the Sheet"
              body="Export PNG or PDF. Pin it to the wall. Drop it in the chat. Crown the champion in vermilion ink."
            />
          </div>
        </div>
      </section>

      {/* ============================================
          PULL-QUOTE & CTA
          ============================================ */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1240px] px-6 py-24 grid grid-cols-12 gap-10 items-center">
          <div className="col-span-12 md:col-span-7">
            <span className="font-display text-vermilion text-7xl leading-none">&ldquo;</span>
            <blockquote className="font-serif italic text-3xl md:text-4xl leading-[1.2] text-ink -mt-4">
              You don&rsquo;t need a CMS, a login, or a dashboard the size of Cleveland.
              You need a bracket. Here it is.
            </blockquote>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-wider2 text-ink-mute">
              &mdash; The Editors
            </p>
          </div>
          <aside className="col-span-12 md:col-span-5 almanac-card p-7">
            <p className="eyebrow">Take the Field</p>
            <h3 className="mt-2 font-display uppercase text-3xl leading-[0.95]">
              Your next tournament<br /><span className="text-vermilion">starts in 60 seconds.</span>
            </h3>
            <p className="mt-4 font-serif text-ink-soft">
              No sign-up. No payment. No download. Just a blank bracket and a roster of names waiting
              to be entered.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/create"><Button variant="primary">Create Tournament</Button></Link>
              <Link to="/dashboard"><Button variant="ghost">View Existing &rarr;</Button></Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

// ============================================================
// Decorative bracket illustration for the landing specimen card
// ============================================================
function SpecimenBracket() {
  const teams = [
    ['Manila Stallions', 'Cebu Kingfishers'],
    ['Davao Dynamos', 'Iloilo Ironclads'],
    ['Baguio Bears', 'Bicol Bolts'],
    ['Tarlac Tigers', 'Cavite Comets'],
  ];
  const winners = ['Manila Stallions', 'Davao Dynamos', 'Bicol Bolts', 'Cavite Comets'];
  const finalists = ['Manila Stallions', 'Cavite Comets'];
  const champion = 'Manila Stallions';

  return (
    <svg viewBox="0 0 720 360" className="w-full h-auto" preserveAspectRatio="xMidYMid meet">
      {/* Connectors */}
      <g stroke="#14110D" strokeWidth="1.2" fill="none">
        {/* R1 -> R2 */}
        <path d="M 180 40 H 220 V 70 H 260" />
        <path d="M 180 100 H 220 V 70 H 260" />
        <path d="M 180 160 H 220 V 190 H 260" />
        <path d="M 180 220 H 220 V 190 H 260" />
        <path d="M 180 280 H 220 V 250 H 260" />
        <path d="M 180 340 H 220 V 250 H 260" />
      </g>
      <g stroke="#C8321E" strokeWidth="2" fill="none">
        {/* R2 -> Final highlighted */}
        <path d="M 380 70 H 420 V 130 H 460" />
        <path d="M 380 190 H 420 V 130 H 460" />
      </g>

      {/* Round 1 matches */}
      {teams.map((pair, i) => (
        <g key={i} transform={`translate(20, ${i * 90 + 20})`}>
          <rect width="160" height="40" fill="#F1EADB" stroke="#14110D" strokeWidth="1" />
          <line x1="0" y1="20" x2="160" y2="20" stroke="#14110D" strokeOpacity="0.3" />
          <text x="10" y="14" fontFamily="Fraunces, serif" fontSize="11"
                fontWeight={winners.includes(pair[0]) ? 700 : 400}
                fill={winners.includes(pair[0]) ? '#C8321E' : '#14110D'}>
            {pair[0]}
          </text>
          <text x="10" y="34" fontFamily="Fraunces, serif" fontSize="11"
                fontWeight={winners.includes(pair[1]) ? 700 : 400}
                fill={winners.includes(pair[1]) ? '#C8321E' : '#14110D'}>
            {pair[1]}
          </text>
          <text x="148" y="14" fontFamily="JetBrains Mono, monospace" fontSize="10" textAnchor="end"
                fontWeight={winners.includes(pair[0]) ? 700 : 400}
                fill={winners.includes(pair[0]) ? '#C8321E' : '#14110D'}>
            {winners.includes(pair[0]) ? '21' : i + 11}
          </text>
          <text x="148" y="34" fontFamily="JetBrains Mono, monospace" fontSize="10" textAnchor="end"
                fontWeight={winners.includes(pair[1]) ? 700 : 400}
                fill={winners.includes(pair[1]) ? '#C8321E' : '#14110D'}>
            {winners.includes(pair[1]) ? '21' : 10 + i}
          </text>
        </g>
      ))}

      {/* Round 2 (semis) */}
      {[
        [winners[0], winners[1]],
        [winners[2], winners[3]],
      ].map((pair, i) => (
        <g key={i} transform={`translate(260, ${i * 180 + 50})`}>
          <rect width="120" height="40" fill="#F1EADB" stroke="#14110D" strokeWidth="1" />
          <line x1="0" y1="20" x2="120" y2="20" stroke="#14110D" strokeOpacity="0.3" />
          <text x="8" y="14" fontFamily="Fraunces, serif" fontSize="10"
                fontWeight={finalists.includes(pair[0]) ? 700 : 400}
                fill={finalists.includes(pair[0]) ? '#C8321E' : '#14110D'}>
            {pair[0]}
          </text>
          <text x="8" y="34" fontFamily="Fraunces, serif" fontSize="10"
                fontWeight={finalists.includes(pair[1]) ? 700 : 400}
                fill={finalists.includes(pair[1]) ? '#C8321E' : '#14110D'}>
            {pair[1]}
          </text>
        </g>
      ))}

      {/* Final */}
      <g transform="translate(460, 110)">
        <rect width="160" height="50" fill="#F1EADB" stroke="#C8321E" strokeWidth="2" />
        <line x1="0" y1="25" x2="160" y2="25" stroke="#C8321E" strokeOpacity="0.4" />
        <text x="10" y="16" fontFamily="Fraunces, serif" fontSize="11" fontWeight="700"
              fill={champion === finalists[0] ? '#C8321E' : '#14110D'}>
          {finalists[0]}
        </text>
        <text x="10" y="40" fontFamily="Fraunces, serif" fontSize="11"
              fill="#14110D">
          {finalists[1]}
        </text>
        <text x="148" y="16" fontFamily="JetBrains Mono, monospace" fontSize="10" textAnchor="end" fontWeight="700" fill="#C8321E">3</text>
        <text x="148" y="40" fontFamily="JetBrains Mono, monospace" fontSize="10" textAnchor="end" fill="#14110D">2</text>
      </g>

      {/* Trophy text */}
      <g transform="translate(630, 135)">
        <text fontFamily="Archivo Black, sans-serif" fontSize="10" fill="#C8321E" letterSpacing="2">CHAMP</text>
        <text y="14" fontFamily="Fraunces, serif" fontSize="11" fontStyle="italic" fill="#14110D">{champion.split(' ')[0]}</text>
      </g>

      {/* Round labels */}
      <text x="20" y="14" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="2" fill="#6B6256">R1 — QUARTERFINALS</text>
      <text x="260" y="44" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="2" fill="#6B6256">R2 — SEMIS</text>
      <text x="460" y="104" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="2" fill="#C8321E">FINAL</text>
    </svg>
  );
}
