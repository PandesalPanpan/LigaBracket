import { Match } from '../../types/tournament';
import MatchCard from './MatchCard';

interface RoundProps {
  matches: Match[];
  positions: Map<string, { x: number; y: number }>;
  matchWidth: number;
  matchHeight: number;
  onSelectMatch?: (match: Match) => void;
}

export default function Round({ matches, positions, matchWidth, matchHeight, onSelectMatch }: RoundProps) {
  return (
    <g>
      {matches.map((match) => {
        const position = positions.get(match.id);
        if (!position) {
          return null;
        }
        return (
          <MatchCard
            key={match.id}
            match={match}
            x={position.x}
            y={position.y}
            width={matchWidth}
            height={matchHeight}
            onSelect={onSelectMatch}
          />
        );
      })}
    </g>
  );
}
