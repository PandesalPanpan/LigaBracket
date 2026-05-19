import { Match } from '../../types/tournament';
import { groupMatchesByRound } from '../../lib/bracketGenerator';
import Round from './Round';

const MATCH_WIDTH = 220;
const MATCH_HEIGHT = 80;
const ROUND_GAP = 60;
const MATCH_VERTICAL_GAP = 20;

function computePositions(rounds: Match[][]) {
  const positions = new Map<string, { x: number; y: number }>();
  const roundZero = rounds[0] || [];
  roundZero.forEach((match, index) => {
    positions.set(match.id, {
      x: 0,
      y: index * (MATCH_HEIGHT + MATCH_VERTICAL_GAP),
    });
  });

  for (let roundIndex = 1; roundIndex < rounds.length; roundIndex += 1) {
    const round = rounds[roundIndex];
    const previous = rounds[roundIndex - 1];
    round.forEach((match, index) => {
      const childA = previous[index * 2];
      const childB = previous[index * 2 + 1];
      const childAPos = childA ? positions.get(childA.id) : undefined;
      const childBPos = childB ? positions.get(childB.id) : undefined;
      const y = childAPos && childBPos ? (childAPos.y + childBPos.y) / 2 : 0;
      positions.set(match.id, {
        x: roundIndex * (MATCH_WIDTH + ROUND_GAP),
        y,
      });
    });
  }

  const width = rounds.length * MATCH_WIDTH + (rounds.length - 1) * ROUND_GAP;
  const height = roundZero.length * MATCH_HEIGHT + (roundZero.length - 1) * MATCH_VERTICAL_GAP;
  return { positions, width, height };
}

interface SingleElimBracketProps {
  matches: Match[];
  onSelectMatch?: (match: Match) => void;
}

export default function SingleElimBracket({ matches, onSelectMatch }: SingleElimBracketProps) {
  const rounds = groupMatchesByRound(matches);
  const { positions, width, height } = computePositions(rounds);

  const connectors = matches
    .filter((match) => match.nextMatchId)
    .map((match) => {
      const from = positions.get(match.id);
      const to = match.nextMatchId ? positions.get(match.nextMatchId) : undefined;
      if (!from || !to) {
        return null;
      }
      const startX = from.x + MATCH_WIDTH;
      const startY = from.y + MATCH_HEIGHT / 2;
      const endX = to.x;
      const endY = to.y + MATCH_HEIGHT / 2;
      const midX = startX + (endX - startX) / 2;
      const highlight = match.status === 'completed';
      return (
        <path
          key={`connector-${match.id}`}
          d={`M ${startX} ${startY} H ${midX} V ${endY} H ${endX}`}
          stroke={highlight ? '#C8321E' : '#14110D'}
          strokeWidth={highlight ? 2.5 : 1}
          strokeOpacity={highlight ? 1 : 0.5}
          fill="none"
        />
      );
    });

  return (
    <svg
      className="h-auto"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMinYMin meet"
    >
      <g>{connectors}</g>
      {rounds.map((round, index) => (
        <Round
          key={`round-${index}`}
          matches={round}
          positions={positions}
          matchWidth={MATCH_WIDTH}
          matchHeight={MATCH_HEIGHT}
          onSelectMatch={onSelectMatch}
        />
      ))}
    </svg>
  );
}
