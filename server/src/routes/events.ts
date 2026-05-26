import { Router } from 'express';
import { getTournamentBySlug } from '../models/tournament';
import { eventBus, BusEvent } from '../services/eventBus';

const router = Router();

router.get('/:slug', (req, res) => {
  const tournament = getTournamentBySlug(req.params.slug);
  if (!tournament) {
    res.status(404).json({ message: 'Tournament not found' });
    return;
  }

  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    'X-Accel-Buffering': 'no',
  });
  res.write(`retry: 4000\n\n`);
  res.write(`event: hello\ndata: ${JSON.stringify({ tournamentId: tournament.id })}\n\n`);

  const send = (e: BusEvent) => {
    res.write(`event: ${e.type}\n`);
    res.write(`data: ${JSON.stringify(e)}\n\n`);
  };

  const unsub = eventBus.subscribe(tournament.id, send);

  const heartbeat = setInterval(() => {
    res.write(`: heartbeat\n\n`);
  }, 25000);

  req.on('close', () => {
    clearInterval(heartbeat);
    unsub();
  });
});

export default router;
