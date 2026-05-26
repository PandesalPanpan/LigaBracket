import { Request, Response, NextFunction } from 'express';
import { getMatchById } from '../models/match';
import { getTournamentById } from '../models/tournament';

export function requireEditTokenForMatch(req: Request, res: Response, next: NextFunction): void {
  const headerToken = req.header('X-Edit-Token');
  if (!headerToken) {
    res.status(403).json({ message: 'Edit token required' });
    return;
  }
  const match = getMatchById(req.params.id);
  if (!match) {
    res.status(404).json({ message: 'Match not found' });
    return;
  }
  const tournament = getTournamentById(match.tournamentId);
  if (!tournament || tournament.editToken !== headerToken) {
    res.status(403).json({ message: 'Invalid edit token' });
    return;
  }
  next();
}
