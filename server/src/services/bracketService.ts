import { randomUUID } from 'crypto';
import { BracketType, MatchStatus, SeedingMode } from '../types';
import { MatchSeed } from '../models/match';

interface LoserRoundDescriptor {
  type: 'drop' | 'reduction';
  winnersRound: number;
  matchCount: number;
}

function shuffleTeams(teams: string[]): string[] {
  const copy = [...teams];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function nextPowerOfTwo(value: number): number {
  let power = 1;
  while (power < value) {
    power *= 2;
  }
  return power;
}

function createMatch(params: {
  round: number;
  matchIndex: number;
  bracketType: BracketType;
  team1?: string | null;
  team2?: string | null;
  status?: MatchStatus;
  isBye?: boolean;
  winner?: string | null;
}): MatchSeed {
  return {
    id: randomUUID(),
    round: params.round,
    matchIndex: params.matchIndex,
    bracketType: params.bracketType,
    team1: params.team1 ?? null,
    team2: params.team2 ?? null,
    score1: null,
    score2: null,
    winner: params.winner ?? null,
    isBye: params.isBye ?? false,
    status: params.status ?? 'pending',
    nextMatchId: null,
    nextMatchSlot: null,
    loserNextMatchId: null,
    loserNextMatchSlot: null,
  };
}

function wireNextMatches(rounds: MatchSeed[][]): void {
  for (let roundIndex = 0; roundIndex < rounds.length - 1; roundIndex += 1) {
    for (let matchIndex = 0; matchIndex < rounds[roundIndex].length; matchIndex += 1) {
      const match = rounds[roundIndex][matchIndex];
      const nextMatch = rounds[roundIndex + 1][Math.floor(matchIndex / 2)];
      match.nextMatchId = nextMatch.id;
      match.nextMatchSlot = matchIndex % 2 === 0 ? 1 : 2;
    }
  }
}

function propagateByeWinners(rounds: MatchSeed[][]): void {
  const allMatches = rounds.flat();
  const matchById = new Map(allMatches.map((match) => [match.id, match]));
  let changed = true;
  while (changed) {
    changed = false;
    for (const match of allMatches) {
      if (match.status !== 'completed' || !match.winner || !match.nextMatchId) {
        continue;
      }
      const nextMatch = matchById.get(match.nextMatchId);
      if (!nextMatch || !match.nextMatchSlot) {
        continue;
      }
      if (match.nextMatchSlot === 1 && !nextMatch.team1) {
        nextMatch.team1 = match.winner;
        changed = true;
      }
      if (match.nextMatchSlot === 2 && !nextMatch.team2) {
        nextMatch.team2 = match.winner;
        changed = true;
      }
      if (nextMatch.team1 && nextMatch.team2 && nextMatch.status === 'pending') {
        nextMatch.status = 'ready';
      }
    }
  }
}

function buildWinnersBracket(params: {
  teams: string[];
  seeding: SeedingMode;
  bracketType: BracketType;
}): MatchSeed[][] {
  const seededTeams = params.seeding === 'random' ? shuffleTeams(params.teams) : [...params.teams];
  const bracketSize = nextPowerOfTwo(seededTeams.length);
  const totalRounds = Math.log2(bracketSize);
  const rounds: MatchSeed[][] = [];

  const byes = bracketSize - seededTeams.length;
  const round1Matches = bracketSize / 2;
  const fullMatches = round1Matches - byes;
  let teamIndex = 0;

  for (let roundIndex = 0; roundIndex < totalRounds; roundIndex += 1) {
    const matchCount = bracketSize / Math.pow(2, roundIndex + 1);
    const roundMatches: MatchSeed[] = [];

    for (let matchIndex = 0; matchIndex < matchCount; matchIndex += 1) {
      let team1: string | null = null;
      let team2: string | null = null;
      let status: MatchStatus = 'pending';
      let isBye = false;
      let winner: string | null = null;

      if (roundIndex === 0) {
        if (matchIndex < fullMatches) {
          team1 = seededTeams[teamIndex++] ?? null;
          team2 = seededTeams[teamIndex++] ?? null;
          status = team1 && team2 ? 'ready' : 'pending';
        } else {
          team1 = seededTeams[teamIndex++] ?? null;
          team2 = null;
          if (team1) {
            isBye = true;
            winner = team1;
            status = 'completed';
          }
        }
      }

      roundMatches.push(
        createMatch({
          round: roundIndex + 1,
          matchIndex,
          bracketType: params.bracketType,
          team1,
          team2,
          status,
          isBye,
          winner,
        })
      );
    }

    rounds.push(roundMatches);
  }

  wireNextMatches(rounds);
  propagateByeWinners(rounds);
  return rounds;
}

function buildLoserRoundDescriptors(bracketSize: number, winnersRounds: number): LoserRoundDescriptor[] {
  const descriptors: LoserRoundDescriptor[] = [];

  if (winnersRounds < 2) {
    return descriptors;
  }

  descriptors.push({
    type: 'drop',
    winnersRound: 1,
    matchCount: bracketSize / 4,
  });

  for (let round = 2; round <= winnersRounds - 1; round += 1) {
    descriptors.push({
      type: 'drop',
      winnersRound: round,
      matchCount: bracketSize / Math.pow(2, round),
    });
    descriptors.push({
      type: 'reduction',
      winnersRound: round,
      matchCount: bracketSize / Math.pow(2, round + 1),
    });
  }

  descriptors.push({
    type: 'drop',
    winnersRound: winnersRounds,
    matchCount: bracketSize / Math.pow(2, winnersRounds),
  });

  return descriptors;
}

export function generateSingleElimination(teams: string[], seeding: SeedingMode): MatchSeed[] {
  const rounds = buildWinnersBracket({ teams, seeding, bracketType: 'winners' });
  return rounds.flat();
}

export function generateDoubleElimination(teams: string[], seeding: SeedingMode): MatchSeed[] {
  const winnersRounds = buildWinnersBracket({ teams, seeding, bracketType: 'winners' });
  const bracketSize = nextPowerOfTwo(teams.length);
  const winnersRoundCount = winnersRounds.length;

  const loserDescriptors = buildLoserRoundDescriptors(bracketSize, winnersRoundCount);
  const loserRounds: MatchSeed[][] = loserDescriptors.map((desc, index) => {
    const roundMatches: MatchSeed[] = [];
    for (let matchIndex = 0; matchIndex < desc.matchCount; matchIndex += 1) {
      roundMatches.push(
        createMatch({
          round: index + 1,
          matchIndex,
          bracketType: 'losers',
        })
      );
    }
    return roundMatches;
  });

  for (let roundIndex = 0; roundIndex < loserRounds.length - 1; roundIndex += 1) {
    const nextDescriptor = loserDescriptors[roundIndex + 1];
    const currentRound = loserRounds[roundIndex];
    const nextRound = loserRounds[roundIndex + 1];

    if (nextDescriptor.type === 'reduction') {
      for (let matchIndex = 0; matchIndex < currentRound.length; matchIndex += 1) {
        const match = currentRound[matchIndex];
        const nextMatch = nextRound[Math.floor(matchIndex / 2)];
        match.nextMatchId = nextMatch.id;
        match.nextMatchSlot = matchIndex % 2 === 0 ? 1 : 2;
      }
    } else {
      for (let matchIndex = 0; matchIndex < currentRound.length; matchIndex += 1) {
        const match = currentRound[matchIndex];
        const nextMatch = nextRound[matchIndex];
        match.nextMatchId = nextMatch.id;
        match.nextMatchSlot = 1;
      }
    }
  }

  const dropRoundIndexByWinnerRound = new Map<number, number>();
  loserDescriptors.forEach((desc, index) => {
    if (desc.type === 'drop') {
      dropRoundIndexByWinnerRound.set(desc.winnersRound, index);
    }
  });

  for (let roundIndex = 0; roundIndex < winnersRounds.length; roundIndex += 1) {
    const roundNumber = roundIndex + 1;
    const dropRoundIndex = dropRoundIndexByWinnerRound.get(roundNumber);
    if (dropRoundIndex === undefined) {
      continue;
    }

    const dropRound = loserRounds[dropRoundIndex];
    const roundMatches = winnersRounds[roundIndex];

    for (let matchIndex = 0; matchIndex < roundMatches.length; matchIndex += 1) {
      const match = roundMatches[matchIndex];
      if (roundNumber === 1) {
        const targetMatch = dropRound[Math.floor(matchIndex / 2)];
        match.loserNextMatchId = targetMatch.id;
        match.loserNextMatchSlot = matchIndex % 2 === 0 ? 1 : 2;
      } else {
        const targetMatch = dropRound[matchIndex];
        match.loserNextMatchId = targetMatch.id;
        match.loserNextMatchSlot = 2;
      }
    }
  }

  const grandFinal = createMatch({
    round: 1,
    matchIndex: 0,
    bracketType: 'grand_final',
  });

  const winnersFinal = winnersRounds[winnersRounds.length - 1][0];
  const losersFinal = loserRounds[loserRounds.length - 1][0];

  winnersFinal.nextMatchId = grandFinal.id;
  winnersFinal.nextMatchSlot = 1;

  losersFinal.nextMatchId = grandFinal.id;
  losersFinal.nextMatchSlot = 2;

  return [...winnersRounds.flat(), ...loserRounds.flat(), grandFinal];
}
