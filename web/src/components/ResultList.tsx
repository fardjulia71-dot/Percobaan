import type { PlaceResult } from '../types';
import { ResultItem } from './ResultItem';

interface Props {
  results: PlaceResult[];
  loading: boolean;
  error: string | null;
}

export function ResultList({ results, loading, error }: Props) {
  if (loading) {
    return <div className="status">Loading…</div>;
  }
  if (error) {
    return <div className="status error">{error}</div>;
  }
  if (results.length === 0) {
    return <div className="status muted">Enter a keyword and location to get started.</div>;
  }
  return (
    <div className="result-list">
      <div className="result-count">{results.length} result{results.length === 1 ? '' : 's'}</div>
      {results.map((r, i) => (
        <ResultItem key={`${r.name}-${i}`} result={r} />
      ))}
    </div>
  );
}
