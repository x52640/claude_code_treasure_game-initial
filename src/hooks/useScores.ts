import { useState, useCallback } from 'react';
import { scoresApi, ScoreRow } from '../lib/api';
import { useAuth } from '../context/AuthContext';

export function useScores() {
  const { token } = useAuth();
  const [scores, setScores] = useState<ScoreRow[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchScores = useCallback(async () => {
    if (!token) return;
    setIsLoading(true);
    setError(null);
    try {
      const data = await scoresApi.history(token);
      setScores(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load scores');
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  return { scores, isLoading, error, fetchScores };
}
