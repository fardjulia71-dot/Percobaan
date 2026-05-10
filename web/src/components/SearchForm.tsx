import React from 'react';

interface Props {
  keyword: string;
  location: string;
  loading: boolean;
  canExport: boolean;
  onKeywordChange: (v: string) => void;
  onLocationChange: (v: string) => void;
  onSearch: () => void;
  onExport: () => void;
}

export function SearchForm(props: Props) {
  const {
    keyword, location, loading, canExport,
    onKeywordChange, onLocationChange, onSearch, onExport,
  } = props;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <form className="search-form" onSubmit={onSubmit}>
      <label className="field">
        <span>Keyword</span>
        <input
          type="text"
          placeholder="e.g. travel agent"
          value={keyword}
          onChange={(e) => onKeywordChange(e.target.value)}
          disabled={loading}
          required
        />
      </label>

      <label className="field">
        <span>Location</span>
        <input
          type="text"
          placeholder="e.g. Bandung"
          value={location}
          onChange={(e) => onLocationChange(e.target.value)}
          disabled={loading}
          required
        />
      </label>

      <div className="actions">
        <button type="submit" className="primary" disabled={loading}>
          {loading ? 'Searching…' : 'Search'}
        </button>
        <button
          type="button"
          className="secondary"
          onClick={onExport}
          disabled={!canExport || loading}
        >
          Export CSV
        </button>
      </div>
    </form>
  );
}
