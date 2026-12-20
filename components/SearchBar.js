"use client";
import Spinner from "./Spinner";

export default function SearchBar({ query, onQueryChange, smart, onSmartChange, onSmartSearch, loading }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (smart) onSmartSearch();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <input
        className="field flex-1"
        type="search"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder={smart ? "Describe what you remember, e.g. “that thing about deadlines”" : "Search titles and text"}
        aria-label="Search notes"
      />
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={smart} onChange={(e) => onSmartChange(e.target.checked)} />
        Search by meaning (AI)
      </label>
      {smart && (
        <button type="submit" className="btn-primary" disabled={loading || !query.trim()}>
          {loading ? <Spinner label="Searching" /> : "Search"}
        </button>
      )}
    </form>
  );
}
