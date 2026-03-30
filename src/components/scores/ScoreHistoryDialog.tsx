import { useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Skeleton } from '../ui/skeleton';
import { ScoreHistoryTable } from './ScoreHistoryTable';
import { useScores } from '../../hooks/useScores';

interface ScoreHistoryDialogProps {
  open: boolean;
  onClose: () => void;
}

export function ScoreHistoryDialog({ open, onClose }: ScoreHistoryDialogProps) {
  const { scores, isLoading, error, fetchScores } = useScores();

  useEffect(() => {
    if (open) fetchScores();
  }, [open, fetchScores]);

  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-amber-900">📜 Score History</DialogTitle>
        </DialogHeader>
        <div className="mt-2 max-h-80 overflow-y-auto">
          {isLoading && (
            <div className="space-y-2 p-2">
              {[1, 2, 3].map((i) => <Skeleton key={i} className="h-8 w-full" />)}
            </div>
          )}
          {error && <p className="text-red-500 text-sm p-2">{error}</p>}
          {!isLoading && !error && <ScoreHistoryTable scores={scores} />}
        </div>
      </DialogContent>
    </Dialog>
  );
}
