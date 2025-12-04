import { Search, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ContentPage } from '../data/content';

interface SearchBarProps {
  onSearch: (query: string) => void;
  searchQuery: string;
  searchResults: ContentPage[];
  onResultClick: (pageId: string) => void;
}

export function SearchBar({ onSearch, searchQuery, searchResults, onResultClick }: SearchBarProps) {
  return (
    <div className="mb-8 relative">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative"
      >
        <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <Search className="w-5 h-5 text-slate-400" />
        </div>
        <input
          type="text"
          placeholder="Buscar en todo el contenido..."
          value={searchQuery}
          onChange={(e) => onSearch(e.target.value)}
          className="w-full pl-12 pr-6 py-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300"
        />
      </motion.div>

      {/* Search results */}
      <AnimatePresence>
        {searchQuery && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full mt-2 w-full bg-slate-900/95 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-black/20 z-50"
          >
            {searchResults.length > 0 ? (
              <div className="max-h-96 overflow-y-auto">
                {searchResults.map((result) => (
                  <motion.button
                    key={result.id}
                    whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                    onClick={() => onResultClick(result.id)}
                    className="w-full flex items-start gap-4 px-6 py-4 border-b border-white/5 last:border-b-0 text-left transition-colors"
                  >
                    <FileText className="w-5 h-5 text-blue-300 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white mb-1">
                        {result.title}
                      </h3>
                      <p className="text-sm text-slate-400 line-clamp-2">
                        {result.content.substring(0, 150)}...
                      </p>
                    </div>
                  </motion.button>
                ))}
              </div>
            ) : (
              <div className="px-6 py-8 text-center">
                <p className="text-slate-400">No se encontraron resultados</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
