import { useState } from 'react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { AuthDialog } from '../auth/AuthDialog';
import { ScoreHistoryDialog } from '../scores/ScoreHistoryDialog';
import { useAuth } from '../../context/AuthContext';

export function Header() {
  const { user, isGuest, isLoading, logout } = useAuth();
  const [showAuth, setShowAuth] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  if (isLoading) return null;

  return (
    <>
      <div className="w-full flex justify-end items-center gap-2 mb-4">
        {user ? (
          <>
            <Badge className="bg-amber-200 text-amber-900 border border-amber-400">
              👤 {user.username}
            </Badge>
            <Button variant="outline" size="sm" className="border-amber-400 text-amber-800 hover:bg-amber-100" onClick={() => setShowHistory(true)}>
              📜 Score History
            </Button>
            <Button variant="outline" size="sm" className="border-amber-400 text-amber-800 hover:bg-amber-100" onClick={logout}>
              Logout
            </Button>
          </>
        ) : isGuest ? (
          <Badge className="bg-gray-100 text-gray-600 border border-gray-300">
            Playing as Guest
          </Badge>
        ) : (
          <Button size="sm" className="bg-amber-600 hover:bg-amber-700 text-white" onClick={() => setShowAuth(true)}>
            Login / Sign Up
          </Button>
        )}
      </div>

      <AuthDialog open={showAuth} onClose={() => setShowAuth(false)} />
      {user && <ScoreHistoryDialog open={showHistory} onClose={() => setShowHistory(false)} />}
    </>
  );
}
