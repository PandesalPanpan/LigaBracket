import { Router } from 'express';
import { randomUUID } from 'crypto';
import { addCommentary, listCommentary } from '../models/commentary';
import { getTournamentBySlug } from '../models/tournament';
import { requireEditTokenForSlug } from '../middleware/requireEditTokenForSlug';
import { eventBus } from '../services/eventBus';

const router = Router();

router.get('/:slug', (req, res) => {
  const t = getTournamentBySlug(req.params.slug);
  if (!t) { res.status(404).json({ message: 'Not found' }); return; }
  res.json(listCommentary(t.id));
});

router.post('/:slug', requireEditTokenForSlug, (req, res) => {
  const t = (req as any).tournament;
  const body = String(req.body?.body ?? '').trim();
  const author = req.body?.author ? String(req.body.author).trim() : null;
  if (!body) { res.status(400).json({ message: 'body is required' }); return; }
  if (body.length > 500) { res.status(400).json({ message: 'body too long (max 500)' }); return; }
  const entry = addCommentary({ id: randomUUID(), tournamentId: t.id, author, body });
  eventBus.publish(t.id, { type: 'commentary', tournamentId: t.id, payload: entry });
  res.status(201).json(entry);
});

export default router;
