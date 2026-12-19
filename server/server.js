import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import connectDB from './config/db.js';
import bugRoutes from './routes/bugRoutes.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: (process.env.CLIENT_URL || 'https://bug-track-a3ng.vercel.app/').split(','), methods: ['GET', 'POST', 'PUT', 'DELETE'] }));
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (req, res) => res.json({ success: true, message: 'BugTrack API is running' }));

app.use('/api/bugs', bugRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
connectDB()
  .then(() => app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`)))
  .catch((err) => { console.error('Database connection failed:', err.message); process.exit(1); });
