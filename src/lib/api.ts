const BASE = '/api';

async function request<T>(
  path: string,
  options: RequestInit = {},
  token?: string
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${BASE}${path}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data as T;
}

export interface AuthResponse {
  token: string;
  user: { id: number; username: string };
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

export const authApi = {
  signup: (username: string, password: string) =>
    request<AuthResponse>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),

  login: (username: string, password: string) =>
    request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),

  me: (token: string) =>
    request<{ id: number; username: string }>('/auth/me', {}, token),
};

export const scoresApi = {
  save: (
    token: string,
    payload: { score: number; result: 'win' | 'tie' | 'loss'; treasureFound: boolean; boxesOpened: number }
  ) =>
    request<{ id: number }>('/scores', {
      method: 'POST',
      body: JSON.stringify(payload),
    }, token),

  history: (token: string) =>
    request<ScoreRow[]>('/scores', {}, token),
};
