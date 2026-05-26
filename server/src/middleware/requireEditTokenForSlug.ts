import { Request, Response, NextFunction } from 'express';
import { getTournamentBySlug } from '../models/tournament';

export function requireEditTokenForSlug(req: Request, res: Response, next: NextFunction): void {
  const token = req.header('X-Edit-Token');
  if (!token) {
    res.status(403).json({ message: 'Edit token required' });
    return;
  }
  const t = getTournamentBySlug(req.params.slug);
  if (!t) {
    res.status(404).json({ message: 'Tournament not found' });
    return;
  }
  if (t.editToken !== token) {
    res.status(403).json({ message: 'Invalid edit token' });
    return;
  }
  (req as any).tournament = t;
  next();
}
