import { Router } from 'express';
import { submitScore } from '../services/advancementService';
import { UpdateScoreInput } from '../types';
import { requireEditTokenForMatch } from '../middleware/requireEditToken';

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

export default router;
