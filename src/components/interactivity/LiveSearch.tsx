// START: live-search-autosuggest-logic
import { useState, useEffect, useRef } from "react";
import { Search, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SearchResult {
  id: string;
  title: string;
  type: 'page' | 'blog' | 'resource' | 'symptom';
  url: string;
  description?: string;
}

interface LiveSearchProps {
  placeholder?: string;
  onResultClick?: (result: SearchResult) => void;
  className?: string;
}

export default function LiveSearch({ 
  placeholder = "Search symptoms, resources, or topics...",
  onResultClick,
  className = ""
}: LiveSearchProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sample search data - in real app, this would come from API
  const searchData: SearchResult[] = [
    { id: '1', title: 'Anxiety Management', type: 'resource', url: '/resources/anxiety-toolkit', description: 'Tools and techniques for managing anxiety' },
    { id: '2', title: 'Depression Recovery', type: 'resource', url: '/resources/depression-recovery', description: 'Support for depression recovery journey' },
    { id: '3', title: 'Panic Attacks', type: 'symptom', url: '/resources/anxiety-toolkit#panic', description: 'Understanding and managing panic attacks' },
    { id: '4', title: 'Sleep Problems', type: 'symptom', url: '/resources/self-care#sleep', description: 'Improving sleep hygiene and quality' },
    { id: '5', title: 'Therapy Approaches', type: 'page', url: '/therapy-approaches', description: 'Learn about our therapeutic methods' },
    { id: '6', title: 'LGBTQ+ Affirming Care', type: 'page', url: '/services/transgender-care', description: 'Specialized support for LGBTQ+ individuals' },
    { id: '7', title: 'Telehealth Services', type: 'page', url: '/telehealth', description: 'Online therapy sessions' },
    { id: '8', title: 'Mental Health in Michigan', type: 'blog', url: '/blog/mental-health-michigan', description: 'Local mental health resources and support' },
    { id: '9', title: 'Stress Management', type: 'symptom', url: '/resources/self-care#stress', description: 'Techniques for managing daily stress' },
    { id: '10', title: 'Relationship Issues', type: 'symptom', url: '/services#couples', description: 'Support for relationship challenges' }
  ];

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    const filteredResults = searchData.filter(item =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.description?.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 8);

    setResults(filteredResults);
    setIsOpen(filteredResults.length > 0);
    setSelectedIndex(-1);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => (prev < results.length - 1 ? prev + 1 : prev));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => (prev > 0 ? prev - 1 : -1));
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0) {
          handleResultClick(results[selectedIndex]);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        inputRef.current?.blur();
        break;
    }
  };

  const handleResultClick = (result: SearchResult) => {
    // Track search result click
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'search_result_click', {
        event_category: 'search',
        event_label: result.title,
        search_term: query,
        result_type: result.type
      });
    }

    if (onResultClick) {
      onResultClick(result);
    } else {
      window.location.href = result.url;
    }
    
    setIsOpen(false);
    setQuery("");
  };

  const clearSearch = () => {
    setQuery("");
    setResults([]);
    setIsOpen(false);
    inputRef.current?.focus();
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'page': return '📄';
      case 'blog': return '📝';
      case 'resource': return '🛠️';
      case 'symptom': return '🎯';
      default: return '🔍';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'page': return 'bg-blue-100 text-blue-800';
      case 'blog': return 'bg-green-100 text-green-800';
      case 'resource': return 'bg-purple-100 text-purple-800';
      case 'symptom': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div ref={searchRef} className={`relative w-full max-w-md ${className}`}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-sage-400" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => query.length >= 2 && setIsOpen(true)}
          placeholder={placeholder}
          className="w-full pl-10 pr-10 py-2 border border-sage-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage-500 focus:border-transparent"
        />
        {query && (
          <button
            onClick={clearSearch}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sage-400 hover:text-sage-600"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-1 bg-white border border-sage-200 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto"
          >
            {results.map((result, index) => (
              <motion.div
                key={result.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className={`px-4 py-3 cursor-pointer border-b border-sage-100 last:border-b-0 ${
                  index === selectedIndex ? 'bg-sage-50' : 'hover:bg-sage-50'
                }`}
                onClick={() => handleResultClick(result)}
              >
                <div className="flex items-start space-x-3">
                  <span className="text-lg">{getTypeIcon(result.type)}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <h4 className="text-sm font-medium text-sage-900 truncate">
                        {result.title}
                      </h4>
                      <span className={`px-2 py-1 text-xs rounded-full ${getTypeColor(result.type)}`}>
                        {result.type}
                      </span>
                    </div>
                    {result.description && (
                      <p className="text-sm text-sage-600 mt-1 line-clamp-2">
                        {result.description}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
            
            {query.length >= 2 && results.length === 0 && (
              <div className="px-4 py-6 text-center text-sage-500">
                <Search className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p>No results found for "{query}"</p>
                <p className="text-sm mt-1">Try searching for symptoms, resources, or therapy topics</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Search suggestions component
export function SearchSuggestions() {
  const popularSearches = [
    "Anxiety management",
    "Depression support", 
    "Panic attacks",
    "Sleep problems",
    "Stress relief",
    "LGBTQ+ therapy",
    "Telehealth",
    "Couples counseling"
  ];

  return (
    <div className="bg-sage-50 p-4 rounded-lg">
      <h4 className="text-sm font-medium text-sage-800 mb-3">Popular searches:</h4>
      <div className="flex flex-wrap gap-2">
        {popularSearches.map((search, index) => (
          <button
            key={index}
            className="px-3 py-1 text-sm bg-white text-sage-700 rounded-full border border-sage-200 hover:border-sage-300 hover:bg-sage-50 transition-colors"
            onClick={() => {
              // Trigger search with this term
              const searchInput = document.querySelector('input[placeholder*="Search"]') as HTMLInputElement;
              if (searchInput) {
                searchInput.value = search;
                searchInput.dispatchEvent(new Event('input', { bubbles: true }));
                searchInput.focus();
              }
            }}
          >
            {search}
          </button>
        ))}
      </div>
    </div>
  );
}
