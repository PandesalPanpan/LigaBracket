import { Router } from 'express';
import { randomUUID } from 'crypto';
import { CreateTournamentInput } from '../types';
import { listTournaments, getTournamentById, createTournament, deleteTournament } from '../models/tournament';
import { listMatchesByTournament, insertMatches } from '../models/match';
import { generateSingleElimination, generateDoubleElimination } from '../services/bracketService';
import { applyAutoByes } from '../services/advancementService';

const router = Router();

router.get('/', (_req, res) => {
  const tournaments = listTournaments();
  res.json(tournaments);
});

router.get('/:id', (req, res) => {
  const tournament = getTournamentById(req.params.id);
  if (!tournament) {
    res.status(404).json({ message: 'Tournament not found' });
    return;
  }
  const matches = listMatchesByTournament(req.params.id);
  res.json({ ...tournament, matches });
});

router.post('/', (req, res) => {
  const body = req.body as CreateTournamentInput;
  if (!body || typeof body.name !== 'string') {
    res.status(400).json({ message: 'Invalid tournament name' });
    return;
  }
  const name = body.name.trim();
  const format = body.format;
  const seeding = body.seeding;
  const teams = Array.isArray(body.teams) ? body.teams.map((team) => String(team).trim()) : [];

  if (!name) {
    res.status(400).json({ message: 'Tournament name is required' });
    return;
  }
  if (teams.length < 3 || teams.length > 64) {
    res.status(400).json({ message: 'Teams must be between 3 and 64' });
    return;
  }
  if (teams.some((team) => !team)) {
    res.status(400).json({ message: 'Team names cannot be empty' });
    return;
  }
  const uniqueTeams = new Set(teams.map((team) => team.toLowerCase()));
  if (uniqueTeams.size !== teams.length) {
    res.status(400).json({ message: 'Team names must be unique' });
    return;
  }
  if (format !== 'single' && format !== 'double') {
    res.status(400).json({ message: 'Invalid format' });
    return;
  }
  if (seeding !== 'random' && seeding !== 'manual') {
    res.status(400).json({ message: 'Invalid seeding mode' });
    return;
  }

  const id = randomUUID();
  // @ts-expect-error - slug+editToken added in Task 1.5
  const tournament = createTournament({
    id,
    name,
    format,
    status: 'in_progress',
    teams,
    seeding,
  });

  const matches =
    format === 'single'
      ? generateSingleElimination(teams, seeding)
      : generateDoubleElimination(teams, seeding);

  insertMatches(id, matches);
  applyAutoByes(id);

  const createdMatches = listMatchesByTournament(id);
  res.status(201).json({ ...tournament, matches: createdMatches });
});

router.delete('/:id', (req, res) => {
  const tournament = getTournamentById(req.params.id);
  if (!tournament) {
    res.status(404).json({ message: 'Tournament not found' });
    return;
  }
  deleteTournament(req.params.id);
  res.json({ success: true });
});

export default router;
