import { Router } from 'express';
import { submitScore } from '../services/advancementService';
import { UpdateScoreInput } from '../types';
import { requireEditTokenForMatch } from '../middleware/requireEditToken';
import { getMatchById, updateMatchSchedule } from '../models/match';
import { eventBus } from '../services/eventBus';

const router = Router();

router.patch('/:id/score', requireEditTokenForMatch, (req, res) => {
  try {
    const result = submitScore(req.params.id, req.body as UpdateScoreInput);
    res.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    res.status(400).json({ message });
  }
});

router.patch('/:id/schedule', requireEditTokenForMatch, (req, res) => {
  const court = req.body?.court ? String(req.body.court).trim() : null;
  const scheduledAt = req.body?.scheduledAt ? String(req.body.scheduledAt) : null;
  if (court && court.length > 64) {
    res.status(400).json({ message: 'court too long' });
    return;
  }
  if (scheduledAt && Number.isNaN(Date.parse(scheduledAt))) {
    res.status(400).json({ message: 'scheduledAt must be ISO timestamp' });
    return;
  }

  updateMatchSchedule({ id: req.params.id, court, scheduledAt });
  const updated = getMatchById(req.params.id);
  if (!updated) {
    res.status(404).json({ message: 'Match not found' });
    return;
  }
  eventBus.publish(updated.tournamentId, {
    type: 'match-scheduled',
    tournamentId: updated.tournamentId,
    matchId: updated.id,
    payload: updated,
  });
  res.json(updated);
});

export default router;
