import { Router } from 'express';
import { getTournamentBySlug } from '../models/tournament';
import { renderOg } from '../services/ogRenderer';

const router = Router();

router.get('/:slug.svg', (req, res) => {
  const t = getTournamentBySlug(req.params.slug);
  if (!t) { res.status(404).json({ message: 'Not found' }); return; }
  const svg = renderOg({
    name: t.name,
    teamsCount: t.teams.length,
    status: t.status,
    winner: t.winner,
    format: t.format,
  });
  res.setHeader('Content-Type', 'image/svg+xml');
  res.setHeader('Cache-Control', 'public, max-age=60');
  res.send(svg);
});

export default router;
