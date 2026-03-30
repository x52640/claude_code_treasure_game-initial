import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { authRouter } from './auth';
import { scoresRouter } from './scores';

const app = express();
app.use(express.json());
app.use(cors({ origin: 'http://localhost:3000' }));

app.use('/api/auth', authRouter);
app.use('/api/scores', scoresRouter);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`API server running at http://localhost:${PORT}`);
});
