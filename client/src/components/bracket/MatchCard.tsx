import { Match } from '../../types/tournament';

interface MatchCardProps {
  match: Match;
  x: number;
  y: number;
  width: number;
  height: number;
  onSelect?: (match: Match) => void;
}

type Visual = {
  bg: string;
  border: string;
  borderWidth: number;
  textColor: string;
  ribbon?: string;
};

const visuals: Record<Match['status'], Visual> = {
  pending: {
    bg: '#E8DFCB',
    border: '#9A8F7E',
    borderWidth: 1,
    textColor: '#6B6256',
  },
  ready: {
    bg: '#F1EADB',
    border: '#14110D',
    borderWidth: 1.5,
    textColor: '#14110D',
    ribbon: 'READY',
  },
  completed: {
    bg: '#F1EADB',
    border: '#14110D',
    borderWidth: 1,
    textColor: '#14110D',
  },
};

export default function MatchCard({ match, x, y, width, height, onSelect }: MatchCardProps) {
  const isClickable = match.status === 'ready';
  const team1Label = match.team1 ?? 'TBD';
  const team2Label = match.team2 ?? (match.isBye ? 'BYE' : 'TBD');
  const winner = match.winner;
  const team2IsBye = match.isBye && !match.team2;
  const v = visuals[match.status];

  const winner1 = winner === match.team1 && winner !== null;
  const winner2 = winner === match.team2 && winner !== null;

  return (
    <foreignObject x={x} y={y} width={width} height={height}>
      <div
        onClick={() => (isClickable && onSelect ? onSelect(match) : null)}
        className={`relative h-full w-full overflow-hidden font-serif text-[13px] ${
          isClickable ? 'cursor-pointer' : 'cursor-default'
        } transition-base ${isClickable ? 'hover:-translate-x-0.5 hover:-translate-y-0.5' : ''}`}
        style={{
          background: v.bg,
          border: `${v.borderWidth}px solid ${v.border}`,
          boxShadow: isClickable ? '3px 3px 0 0 #C8321E' : match.status === 'completed' ? '3px 3px 0 0 #14110D' : 'none',
        }}
      >
        {/* Ribbon corner for READY matches */}
        {v.ribbon ? (
          <div
            className="absolute top-0 right-0 bg-vermilion text-paper font-mono uppercase"
            style={{ fontSize: '7px', letterSpacing: '0.16em', padding: '2px 6px' }}
          >
            {v.ribbon}
          </div>
        ) : null}

        {/* Team 1 row */}
        <div
          className="flex h-1/2 items-center justify-between gap-2 px-3"
          style={{ borderBottom: `1px dashed ${v.border}`, opacity: match.status === 'pending' ? 0.7 : 1 }}
        >
          <div className="flex items-center gap-2 min-w-0">
            {winner1 ? (
              <span className="font-display text-vermilion text-xs">&#9656;</span>
            ) : null}
            <span
              className={`truncate ${winner1 ? 'font-bold text-vermilion' : ''}`}
              style={{ color: winner1 ? '#C8321E' : v.textColor }}
            >
              {team1Label}
            </span>
          </div>
          {match.status === 'completed' ? (
            <span
              className={`num font-bold tabular-nums ${winner1 ? 'text-vermilion' : 'text-ink-mute'}`}
              style={{ fontSize: '14px' }}
            >
              {match.score1}
            </span>
          ) : null}
        </div>

        {/* Team 2 row */}
        <div
          className="flex h-1/2 items-center justify-between gap-2 px-3"
          style={{ opacity: match.status === 'pending' ? 0.7 : 1 }}
        >
          <div className="flex items-center gap-2 min-w-0">
            {winner2 ? (
              <span className="font-display text-vermilion text-xs">&#9656;</span>
            ) : null}
            <span
              className={`truncate ${
                team2IsBye ? 'italic text-ink-faint' : winner2 ? 'font-bold text-vermilion' : ''
              }`}
              style={{ color: team2IsBye ? '#9A8F7E' : winner2 ? '#C8321E' : v.textColor }}
            >
              {team2Label}
            </span>
          </div>
          {match.status === 'completed' && !team2IsBye ? (
            <span
              className={`num font-bold tabular-nums ${winner2 ? 'text-vermilion' : 'text-ink-mute'}`}
              style={{ fontSize: '14px' }}
            >
              {match.score2}
            </span>
          ) : null}
        </div>
      </div>
    </foreignObject>
  );
}
