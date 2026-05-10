import type { PlaceResult } from '../types';

export function ResultItem({ result }: { result: PlaceResult }) {
  return (
    <article className="result-item">
      <h3>{result.name || '(no name)'}</h3>
      {result.address && (
        <p className="line">
          <span className="label">Address</span>
          <span>{result.address}</span>
        </p>
      )}
      {result.phone && (
        <p className="line">
          <span className="label">Phone</span>
          <a href={`tel:${result.phone.replace(/\s+/g, '')}`}>{result.phone}</a>
        </p>
      )}
    </article>
  );
}
