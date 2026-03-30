import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { ScoreRow } from '../../lib/api';

interface ScoreHistoryTableProps {
  scores: ScoreRow[];
}

const resultStyles: Record<string, string> = {
  win: 'bg-green-100 text-green-800 border-green-300',
  tie: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  loss: 'bg-red-100 text-red-800 border-red-300',
};

function formatDate(ts: number) {
  return new Date(ts).toLocaleDateString('zh-TW', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  });
}

export function ScoreHistoryTable({ scores }: ScoreHistoryTableProps) {
  if (scores.length === 0) {
    return <p className="text-center text-amber-700 py-4">No games played yet.</p>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Date</TableHead>
          <TableHead className="text-right">Score</TableHead>
          <TableHead className="text-center">Result</TableHead>
          <TableHead className="text-center">Chests Opened</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {scores.map((s) => (
          <TableRow key={s.id}>
            <TableCell className="text-sm text-amber-700">{formatDate(s.played_at)}</TableCell>
            <TableCell className={`text-right font-medium ${s.score >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              ${s.score}
            </TableCell>
            <TableCell className="text-center">
              <Badge className={`border ${resultStyles[s.result]}`} variant="outline">
                {s.result.charAt(0).toUpperCase() + s.result.slice(1)}
              </Badge>
            </TableCell>
            <TableCell className="text-center text-amber-700">{s.boxes_opened}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
