import { ChevronRight, Home } from 'lucide-react';
import { motion } from 'motion/react';
import { ContentPage } from '../data/content';
import { content } from '../data/content';

interface BreadcrumbsProps {
  currentPage?: ContentPage;
}

export function Breadcrumbs({ currentPage }: BreadcrumbsProps) {
  if (!currentPage) return null;

  const buildPath = (page: ContentPage): ContentPage[] => {
    const path: ContentPage[] = [page];
    let current = page;
    
    while (current.parent) {
      const parent = content.find(p => p.id === current.parent);
      if (parent) {
        path.unshift(parent);
        current = parent;
      } else {
        break;
      }
    }
    
    return path;
  };

  const path = buildPath(currentPage);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8 flex items-center gap-2 flex-wrap"
    >
      <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 backdrop-blur-md border border-white/10 rounded-lg">
        <Home className="w-3.5 h-3.5 text-slate-400" />
      </div>
      
      {path.map((page, index) => (
        <div key={page.id} className="flex items-center gap-2">
          <ChevronRight className="w-4 h-4 text-slate-600" />
          <div className={`px-3 py-1.5 rounded-lg ${
            index === path.length - 1
              ? 'bg-blue-500/10 border border-blue-500/20 text-blue-300'
              : 'bg-white/5 border border-white/10 text-slate-400'
          }`}>
            <span className="text-sm">
              {page.title}
            </span>
          </div>
        </div>
      ))}
    </motion.nav>
  );
}
