import { Router } from 'express';
import { db } from './db';
import { requireAuth } from './middleware';
import { SaveScoreBody, ScoreRow } from './types';

export const scoresRouter = Router();

scoresRouter.post('/', requireAuth, (req, res) => {
  const { score, result, treasureFound, boxesOpened } = req.body as SaveScoreBody;
  const { userId } = res.locals.user;

  if (score === undefined || !result || treasureFound === undefined || boxesOpened === undefined) {
    res.status(400).json({ error: 'Missing required fields' });
    return;
  }

  const insert = db.prepare(
    'INSERT INTO scores (user_id, score, result, treasure_found, boxes_opened, played_at) VALUES (?, ?, ?, ?, ?, ?)'
  );
  const info = insert.run(userId, score, result, treasureFound ? 1 : 0, boxesOpened, Date.now());

  res.json({ id: info.lastInsertRowid });
});

scoresRouter.get('/', requireAuth, (req, res) => {
  const { userId } = res.locals.user;
  const rows = db.prepare(
    'SELECT * FROM scores WHERE user_id = ? ORDER BY played_at DESC LIMIT 20'
  ).all(userId) as ScoreRow[];
  res.json(rows);
});
