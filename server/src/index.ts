import express from 'express';
import cors from 'cors';
import { initDb } from './db/migrations';
import tournamentRoutes from './routes/tournaments';
import matchRoutes from './routes/matches';
import eventsRoutes from './routes/events';
import commentaryRoutes from './routes/commentary';
import predictionsRoutes from './routes/predictions';
import ogRoutes from './routes/og';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

initDb();

app.use('/api/tournaments', tournamentRoutes);
app.use('/api/matches', matchRoutes);
app.use('/api/events', eventsRoutes);
app.use('/api/commentary', commentaryRoutes);
app.use('/api/predictions', predictionsRoutes);
app.use('/og', ogRoutes);

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
