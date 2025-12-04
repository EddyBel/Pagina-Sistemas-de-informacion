import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronDown, Home, Menu, X, BookOpen } from 'lucide-react';
import { useState } from 'react';
import { content } from '../data/content';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  currentPage: string;
  onPageChange: (pageId: string) => void;
}

export function Sidebar({ isOpen, onToggle, currentPage, onPageChange }: SidebarProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['5', '5.1', '5.2']));

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  const getChildren = (parentId: string) => {
    return content.filter(page => page.parent === parentId).sort((a, b) => a.order - b.order);
  };

  const hasChildren = (pageId: string) => {
    return content.some(page => page.parent === pageId);
  };

  const renderPageItem = (page: typeof content[0], level: number = 0) => {
    const isExpanded = expandedSections.has(page.id);
    const isActive = currentPage === page.id;
    const children = getChildren(page.id);

    return (
      <div key={page.id}>
        <motion.button
          whileHover={{ x: 4 }}
          onClick={() => {
            if (hasChildren(page.id)) {
              toggleSection(page.id);
            }
            onPageChange(page.id);
          }}
          className={`w-full flex items-center gap-2 px-4 py-2.5 rounded-lg transition-all duration-200 group ${
            isActive 
              ? 'bg-white/10 text-white border border-white/20' 
              : 'text-slate-300 hover:bg-white/5 hover:text-white'
          }`}
          style={{ paddingLeft: `${(level + 1) * 16}px` }}
        >
          {hasChildren(page.id) && (
            <motion.div
              animate={{ rotate: isExpanded ? 90 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronRight className="w-4 h-4" />
            </motion.div>
          )}
          <span className="flex-1 text-left text-sm">{page.title}</span>
        </motion.button>

        <AnimatePresence>
          {isExpanded && children.length > 0 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              {children.map(child => renderPageItem(child, level + 1))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const rootPages = content.filter(page => !page.parent).sort((a, b) => a.order - b.order);

  return (
    <>
      {/* Toggle button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onToggle}
        className="fixed top-6 left-6 z-50 p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl hover:bg-white/20 transition-all duration-300 hover:shadow-lg"
      >
        {isOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
      </motion.button>

      {/* Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onToggle}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 lg:hidden"
            />

            {/* Sidebar content */}
            <motion.aside
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 h-screen w-80 bg-slate-900/80 backdrop-blur-xl border-r border-white/10 z-40 flex flex-col"
            >
              {/* Header */}
              <div className="p-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-lg">
                    <BookOpen className="w-6 h-6 text-blue-300" />
                  </div>
                  <div>
                    <h2 className="text-white">Módulo 5</h2>
                    <p className="text-sm text-slate-400">Métricas y Evaluación</p>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <nav className="flex-1 overflow-y-auto p-4 space-y-1">
                {/* Home button */}
                <motion.button
                  whileHover={{ x: 4 }}
                  onClick={() => onPageChange('home')}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 group ${
                    currentPage === 'home'
                      ? 'bg-white/10 text-white border border-white/20'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Home className="w-4 h-4" />
                  <span className="text-sm">Inicio</span>
                </motion.button>

                <div className="h-px bg-white/10 my-4" />

                {/* Content navigation */}
                {rootPages.map(page => renderPageItem(page))}
              </nav>

              {/* Footer */}
              <div className="p-4 border-t border-white/10">
                <div className="px-4 py-3 bg-white/5 rounded-lg border border-white/10">
                  <p className="text-xs text-slate-400">
                    Sistemas de Información I
                  </p>
                  {/* <p className="text-xs text-slate-500 mt-1">
                    Florín 2025
                  </p> */}
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
