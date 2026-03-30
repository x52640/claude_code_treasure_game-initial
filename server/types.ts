export interface JwtPayload {
  userId: number;
  username: string;
  iat: number;
  exp: number;
}

export interface UserRow {
  id: number;
  username: string;
  password: string;
  created_at: number;
}

export interface ScoreRow {
  id: number;
  user_id: number;
  score: number;
  result: 'win' | 'tie' | 'loss';
  treasure_found: number;
  boxes_opened: number;
  played_at: number;
}

export interface SaveScoreBody {
  score: number;
  result: 'win' | 'tie' | 'loss';
  treasureFound: boolean;
  boxesOpened: number;
}
