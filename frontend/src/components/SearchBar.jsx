import React, { useState, useEffect, useRef } from 'react';
import { searchItems } from '../utils/api';

const SearchBar = ({ onSelect }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const fetchSearchResults = async () => {
      if (query.trim().length > 0) {
        try {
          const data = await searchItems(query);
          setResults(data);
          setIsOpen(true);
        } catch (err) {
          console.error("Failed to fetch autocomplete", err);
        }
      } else {
        setResults([]);
        setIsOpen(false);
      }
    };

    const timeoutId = setTimeout(() => {
      fetchSearchResults();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [query]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [wrapperRef]);

  const handleSelect = (item) => {
    setQuery('');
    setIsOpen(false);
    onSelect(item);
  };

  return (
    <div className="search-input-wrapper" ref={wrapperRef}>
      <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
      <input 
        type="text" 
        className="search-input"
        placeholder="Quick search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => { if(results.length > 0) setIsOpen(true) }}
      />
      {isOpen && results.length > 0 && (
        <div className="autocomplete-dropdown">
          {results.map((item) => (
            <div 
              key={item.id} 
              style={{
                padding: '0.75rem 1rem',
                borderBottom: '1px solid var(--border-color)',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between'
              }}
              onClick={() => handleSelect(item)}
            >
              <div>
                <span style={{ display: 'block', color: 'var(--text-main)', fontSize: '0.875rem' }}>{item.item_name}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.table_name}</span>
              </div>
              <span className="badge" style={{ alignSelf: 'center' }}>Qty: {item.quantity}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
