import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useSearch } from '../hooks/useSearch';

interface SearchBarProps {
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = 'Caută lecții, elemente, formule, noțiuni...',
}) => {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const results = useSearch(query);
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (route: string) => {
    setOpen(false);
    setQuery('');
    navigate(route);
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <div className="relative flex items-center">
        <Search
          className="w-4 h-4 text-slate-400 dark:text-slate-400 absolute left-3 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder={placeholder}
          aria-label="Căutare globală în platformă"
          className="w-full pl-9 pr-8 py-2 text-sm rounded-lg bg-slate-100 dark:bg-[#0B223E] border border-slate-200 dark:border-[#1E436B] text-slate-900 dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#087E88] dark:focus:ring-[#4CE5CE]"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setOpen(false);
            }}
            aria-label="Șterge căutarea"
            className="absolute right-2.5 p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {open && query.trim().length >= 2 && (
        <div className="absolute left-0 right-0 mt-2 rounded-xl bg-white dark:bg-[#0F2744] border border-slate-200 dark:border-[#1E436B] shadow-xl z-50 max-h-80 overflow-y-auto">
          {results.length === 0 ? (
            <div className="p-4 text-sm text-slate-600 dark:text-slate-400">
              Nu s-au găsit rezultate pentru „{query}”. Încercați termenul fără abrevieri sau verificați Dicționarul chimic.
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-[#1E436B]">
              {results.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(item.route)}
                    className="w-full text-left px-4 py-3 hover:bg-slate-50 dark:hover:bg-[#12365A] transition-colors flex flex-col gap-0.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-slate-900 dark:text-white truncate">
                        {item.title}
                      </span>
                      <span className="text-xs font-mono text-[#087E88] dark:text-[#4CE5CE] shrink-0">
                        {item.type}
                      </span>
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {item.subtitle}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};
