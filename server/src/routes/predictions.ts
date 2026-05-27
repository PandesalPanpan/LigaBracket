import { Router } from 'express';
import { getTournamentBySlug } from '../models/tournament';
import { listMatchesByTournament } from '../models/match';
import { upsertPrediction, listPredictions } from '../models/prediction';
import { computeLeaderboard } from '../services/predictionScoring';

const router = Router();

router.get('/:slug/leaderboard', (req, res) => {
  const t = getTournamentBySlug(req.params.slug);
  if (!t) { res.status(404).json({ message: 'Not found' }); return; }
  const matches = listMatchesByTournament(t.id);
  const predictions = listPredictions(t.id);
  res.json(computeLeaderboard(matches, predictions, t.winner));
});

router.post('/:slug', (req, res) => {
  const t = getTournamentBySlug(req.params.slug);
  if (!t) { res.status(404).json({ message: 'Not found' }); return; }
  const viewerToken = String(req.body?.viewerToken ?? '').trim();
  const displayName = String(req.body?.displayName ?? '').trim();
  const picks = req.body?.picks ?? {};
  if (!viewerToken || viewerToken.length > 64) { res.status(400).json({ message: 'viewerToken required' }); return; }
  if (!displayName || displayName.length > 40) { res.status(400).json({ message: 'displayName required (max 40)' }); return; }
  const entry = upsertPrediction({ tournamentId: t.id, viewerToken, displayName, picks });
  res.status(201).json(entry);
});

export default router;
