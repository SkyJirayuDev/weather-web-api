import { FormEvent, useEffect, useMemo, useState } from 'react'

import { useCitySuggestions } from '../hooks/useCitySuggestions'
import { LocationSuggestion } from '../types/weather'

type SearchFormProps = {
  defaultValue?: string
  loading?: boolean
  onSearch: (query: string) => void
}

export const SearchForm = ({ defaultValue = '', loading = false, onSearch }: SearchFormProps) => {
  const [query, setQuery] = useState(defaultValue)
  const [pendingSearch, setPendingSearch] = useState<string | null>(null) // holds canonical query from a suggestion selection
  const [isFocused, setIsFocused] = useState(false)

  const suggestions = useCitySuggestions(query) // debounced API-backed suggestions for city names

  useEffect(() => {
    setQuery(defaultValue)
    setPendingSearch(null)
  }, [defaultValue])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = query.trim()
    const value = pendingSearch ?? trimmed // prefer suggestion payload when available
    if (!value) {
      return
    }
    onSearch(value)
    suggestions.reset()
    setPendingSearch(null)
  }

  const formattedQuery = useMemo(
    () => query.trim(),
    [query],
  )

  const shouldShowSuggestions =
    isFocused && formattedQuery.length >= 2 && suggestions.hasSuggestions && !loading

  const selectSuggestion = (suggestion: LocationSuggestion) => {
    setQuery(suggestion.displayName)
    setPendingSearch(suggestion.searchValue)
    suggestions.reset()
    window.setTimeout(() => {
      setIsFocused(false)
    }, 120)
  }

  return (
    <form className="search-form" onSubmit={handleSubmit} role="search" aria-label="Search for a city">
      <label htmlFor="location" className="sr-only">
        City name
      </label>
      <div className="search-field">
        <span className="search-icon" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="7" />
            <line x1="20" y1="20" x2="16.65" y2="16.65" />
          </svg>
        </span>
        <input
          id="location"
          type="text"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setPendingSearch(null)
          }}
          onFocus={() => setIsFocused(true)}
          onBlur={() => {
            window.setTimeout(() => {
              setIsFocused(false)
            }, 120)
          }}
          className="search-input"
          placeholder="Search city"
          spellCheck={false}
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={shouldShowSuggestions}
          aria-controls="search-suggestions"
        />
        {shouldShowSuggestions ? (
          <ul id="search-suggestions" role="listbox" className="suggestions">
            {suggestions.suggestions.map((item) => (
              <li key={item.id}>
                <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => selectSuggestion(item)}>
                  <span className="suggestion-main">{item.displayName}</span>
                  <span className="suggestion-meta">Lat {item.latitude.toFixed(2)}, Lon {item.longitude.toFixed(2)}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <button type="submit" className="primary" disabled={loading}>
        {loading ? 'Searching…' : 'Search'}
      </button>
    </form>
  )
}

export default SearchForm
