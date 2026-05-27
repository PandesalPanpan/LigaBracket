export type TournamentFormat = 'single' | 'double';
export type TournamentStatus = 'pending' | 'in_progress' | 'completed';
export type SeedingMode = 'random' | 'manual';
export type BracketType = 'winners' | 'losers' | 'grand_final';
export type MatchStatus = 'pending' | 'ready' | 'completed';

export interface Tournament {
  id: string;
  name: string;
  format: TournamentFormat;
  status: TournamentStatus;
  teams: string[];
  seeding: SeedingMode;
  slug: string;
  editToken: string;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
  winner: string | null;
}

export interface Match {
  id: string;
  tournamentId: string;
  round: number;
  matchIndex: number;
  bracketType: BracketType;
  team1: string | null;
  team2: string | null;
  score1: number | null;
  score2: number | null;
  winner: string | null;
  isBye: boolean;
  status: MatchStatus;
  nextMatchId: string | null;
  nextMatchSlot: number | null;
  loserNextMatchId: string | null;
  loserNextMatchSlot: number | null;
  court: string | null;
  scheduledAt: string | null;
}

export interface TournamentWithMatches extends Tournament {
  matches: Match[];
}

export interface CreateTournamentInput {
  name: string;
  format: TournamentFormat;
  teams: string[];
  seeding: SeedingMode;
}

export interface UpdateScoreInput {
  score1: number;
  score2: number;
}

export interface PredictionPicks {
  champion?: string;
  matchWinners?: Record<string, string>;
}

export interface Prediction {
  id: string;
  tournamentId: string;
  viewerToken: string;
  displayName: string;
  picks: PredictionPicks;
  createdAt: string;
  updatedAt: string;
}

export interface CommentaryEntry {
  id: string;
  tournamentId: string;
  author: string | null;
  body: string;
  createdAt: string;
}
