import type { PlaceResult } from '../types';

const HEADER = ['Name', 'Address', 'Phone'];

function escapeCell(value: string): string {
  const needsQuote = /[",\n]/.test(value);
  const sanitized = value.replace(/"/g, '""');
  return needsQuote ? `"${sanitized}"` : sanitized;
}

export function toCsv(results: PlaceResult[]): string {
  const lines = [HEADER.join(',')];
  for (const r of results) {
    lines.push([escapeCell(r.name), escapeCell(r.address), escapeCell(r.phone)].join(','));
  }
  return lines.join('\n') + '\n';
}

/** Triggers a CSV file download in the browser. */
export function downloadCsv(results: PlaceResult[], baseName = 'leadgen'): void {
  const csv = toCsv(results);
  // Prepend a BOM so Excel detects UTF-8 correctly.
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const ts = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 15);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${baseName}_${ts}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
