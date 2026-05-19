import { Match } from '../../types/tournament';
import { groupMatchesByRound } from '../../lib/bracketGenerator';
import Round from './Round';

const MATCH_WIDTH = 220;
const MATCH_HEIGHT = 80;
const ROUND_GAP = 60;
const MATCH_VERTICAL_GAP = 20;
const SECTION_GAP = 120;

function computePositions(rounds: Match[][], offsetX = 0, offsetY = 0) {
  const positions = new Map<string, { x: number; y: number }>();
  const roundZero = rounds[0] || [];
  roundZero.forEach((match, index) => {
    positions.set(match.id, {
      x: offsetX,
      y: offsetY + index * (MATCH_HEIGHT + MATCH_VERTICAL_GAP),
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
      const y = childAPos && childBPos ? (childAPos.y + childBPos.y) / 2 : offsetY;
      positions.set(match.id, {
        x: offsetX + roundIndex * (MATCH_WIDTH + ROUND_GAP),
        y,
      });
    });
  }

  const width = rounds.length * MATCH_WIDTH + (rounds.length - 1) * ROUND_GAP;
  const height = roundZero.length * MATCH_HEIGHT + (roundZero.length - 1) * MATCH_VERTICAL_GAP;
  return { positions, width, height };
}

interface DoubleElimBracketProps {
  matches: Match[];
  onSelectMatch?: (match: Match) => void;
}

export default function DoubleElimBracket({ matches, onSelectMatch }: DoubleElimBracketProps) {
  const winners = matches.filter((match) => match.bracketType === 'winners');
  const losers = matches.filter((match) => match.bracketType === 'losers');
  const grandFinal = matches.find((match) => match.bracketType === 'grand_final');

  const winnerRounds = groupMatchesByRound(winners);
  const loserRounds = groupMatchesByRound(losers);

  const winnerLayout = computePositions(winnerRounds, 0, 0);
  const loserLayout = computePositions(loserRounds, 0, winnerLayout.height + SECTION_GAP);

  const totalWidth = Math.max(winnerLayout.width, loserLayout.width) + MATCH_WIDTH + ROUND_GAP * 2;
  const totalHeight = winnerLayout.height + SECTION_GAP + loserLayout.height;

  const grandFinalX = Math.max(winnerLayout.width, loserLayout.width) + ROUND_GAP;
  const winnersCenter = winnerLayout.height / 2;
  const losersCenter = loserLayout.height / 2 + winnerLayout.height + SECTION_GAP;
  const grandFinalY = (winnersCenter + losersCenter) / 2 - MATCH_HEIGHT / 2;

  const positions = new Map<string, { x: number; y: number }>([
    ...winnerLayout.positions,
    ...loserLayout.positions,
  ]);

  if (grandFinal) {
    positions.set(grandFinal.id, { x: grandFinalX, y: grandFinalY });
  }

  const connectors = matches
    .flatMap((match) => {
      const items: Array<{
        id: string;
        from: { x: number; y: number };
        to: { x: number; y: number };
        highlight: boolean;
      }> = [];
      const from = positions.get(match.id);
      if (!from) {
        return items;
      }

      if (match.nextMatchId) {
        const to = positions.get(match.nextMatchId);
        if (to) {
          items.push({ id: `${match.id}-next`, from, to, highlight: match.status === 'completed' });
        }
      }
      if (match.loserNextMatchId) {
        const to = positions.get(match.loserNextMatchId);
        if (to) {
          items.push({ id: `${match.id}-loser`, from, to, highlight: false });
        }
      }
      return items;
    })
    .map(({ id, from, to, highlight }) => {
      const startX = from.x + MATCH_WIDTH;
      const startY = from.y + MATCH_HEIGHT / 2;
      const endX = to.x;
      const endY = to.y + MATCH_HEIGHT / 2;
      const midX = startX + (endX - startX) / 2;
      return (
        <path
          key={`connector-${id}`}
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
      width={totalWidth}
      height={totalHeight}
      viewBox={`0 0 ${totalWidth} ${totalHeight}`}
      preserveAspectRatio="xMinYMin meet"
    >
      <g>{connectors}</g>
      <text x={0} y={20} className="fill-muted text-sm font-semibold" style={{ fill: '#14110D', fontFamily: 'Archivo Black, sans-serif', letterSpacing: '0.18em', textTransform: 'uppercase' }}>
        Winners Bracket
      </text>
      {winnerRounds.map((round, index) => (
        <Round
          key={`winner-${index}`}
          matches={round}
          positions={positions}
          matchWidth={MATCH_WIDTH}
          matchHeight={MATCH_HEIGHT}
          onSelectMatch={onSelectMatch}
        />
      ))}
      <text x={0} y={winnerLayout.height + SECTION_GAP + 20} className="fill-muted text-sm font-semibold" style={{ fill: '#14110D', fontFamily: 'Archivo Black, sans-serif', letterSpacing: '0.18em', textTransform: 'uppercase' }}>
        Losers Bracket
      </text>
      {loserRounds.map((round, index) => (
        <Round
          key={`loser-${index}`}
          matches={round}
          positions={positions}
          matchWidth={MATCH_WIDTH}
          matchHeight={MATCH_HEIGHT}
          onSelectMatch={onSelectMatch}
        />
      ))}
      {grandFinal ? (
        <Round
          matches={[grandFinal]}
          positions={positions}
          matchWidth={MATCH_WIDTH}
          matchHeight={MATCH_HEIGHT}
          onSelectMatch={onSelectMatch}
        />
      ) : null}
    </svg>
  );
}
