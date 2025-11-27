/**
 * Backend API structure - skeleton only
 * TODO: Implement routes and server logic
 */

import express from 'express';
import cors from 'cors';
import { config } from './config';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes - TODO: Implement
app.get('/api/status', (_req, res) => {
  // TODO: Implement status check
  res.json({ status: 'TODO' });
});

app.post('/api/wallet/create', (_req, res) => {
  // TODO: Implement wallet creation
  res.json({ message: 'TODO' });
});

app.post('/api/tx/send', (_req, res) => {
  // TODO: Implement transaction sending
  res.json({ message: 'TODO' });
});

// Server start
const PORT = config.port;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
