import { useEffect, useState } from 'react';
import { searchPlaces } from './api/placesApi';
import type { PlaceResult } from './types';
import { SearchForm } from './components/SearchForm';
import { ResultList } from './components/ResultList';
import { downloadCsv } from './utils/csv';

const ENV_KEY = (import.meta.env.VITE_PLACES_API_KEY as string | undefined) ?? '';
const LS_KEY = 'leadgen.placesApiKey';

export default function App() {
  const [apiKey, setApiKey] = useState<string>(() => {
    return ENV_KEY || localStorage.getItem(LS_KEY) || '';
  });
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [results, setResults] = useState<PlaceResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Persist user-entered key (only when env var isn't set).
  useEffect(() => {
    if (!ENV_KEY) localStorage.setItem(LS_KEY, apiKey);
  }, [apiKey]);

  const onSearch = async () => {
    if (!apiKey.trim()) {
      setError('Please set your Google Places API key first.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const list = await searchPlaces({ apiKey: apiKey.trim(), keyword, location });
      setResults(list);
      if (list.length === 0) setError('No results found.');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown error');
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const onExport = () => {
    if (results.length === 0) return;
    downloadCsv(results);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>LeadGen Maps</h1>
        <p className="subtitle">Search Google Maps businesses and export to CSV.</p>
      </header>

      {!ENV_KEY && (
        <section className="api-key">
          <label className="field">
            <span>Google Places API key</span>
            <input
              type="password"
              placeholder="Paste your API key (stored locally in your browser)"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              autoComplete="off"
            />
          </label>
          <p className="hint">
            Tip: restrict the key by HTTP referrer in Google Cloud Console before using on a public site.
          </p>
        </section>
      )}

      <SearchForm
        keyword={keyword}
        location={location}
        loading={loading}
        canExport={results.length > 0}
        onKeywordChange={setKeyword}
        onLocationChange={setLocation}
        onSearch={onSearch}
        onExport={onExport}
      />

      <main>
        <ResultList results={results} loading={loading} error={error} />
      </main>

      <footer className="app-footer">
        Uses the Google Places API (New) Text Search endpoint.
      </footer>
    </div>
  );
}
