import React from 'react';
import { motion } from 'framer-motion';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
    const pages = [];
    const delta = 1; // Number of pages around current page

    for (let i = 1; i <= totalPages; i++) {
        // Condition for always showing: 
        // 1. First Page
        // 2. Last Page
        // 3. Current Page
        // 4. Neighbors of Current Page (i.e. i >= currentPage - delta && i <= currentPage + delta)
        if (
            i === 1 || 
            i === totalPages || 
            (i >= currentPage - delta && i <= currentPage + delta)
        ) {
            pages.push(i);
        } else if (
            i === currentPage - delta - 1 || 
            i === currentPage + delta + 1
        ) {
            // Add ellipsis placeholder
            pages.push('...');
        }
    }

    // Filter consecutive ellipses (though logic above technically Prevents them)
    return pages.filter((item, index) => {
        return item !== '...' || pages[index - 1] !== '...';
    });
  };

  const pageNumbers = getPageNumbers();

  return (
    <nav className="flex items-center justify-center gap-3 py-12 border-t border-primary/5">
      {/* Previous Button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="group px-4 py-2 text-[11px] font-mono uppercase tracking-[0.3em] text-text-secondary hover:text-primary disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-200"
      >
         <span className="inline-block transition-transform group-hover:-translate-x-1">←</span> Prev
      </button>

      {/* Page Numbers */}
      <div className="flex items-center gap-1">
        {pageNumbers.map((page, index) => {
          if (page === '...') {
            return (
              <span key={`ellipsis-${index}`} className="px-3 text-text-secondary/40 font-mono text-sm select-none">
                ...
              </span>
            );
          }

          const isActive = currentPage === page;

          return (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`relative h-10 w-10 flex items-center justify-center text-sm font-mono transition-all duration-200 ${
                isActive 
                ? 'text-primary font-bold' 
                : 'text-text-secondary hover:text-primary'
              }`}
            >
              <span className="relative z-10">{page.toString().padStart(2, '0')}</span>
              {isActive && (
                <motion.div 
                    layoutId="pagination-active"
                    className="absolute inset-0 bg-primary/5 rounded-sm"
                    transition={{ type: "spring", bounce: 0.1, duration: 0.5 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Next Button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="group px-4 py-2 text-[11px] font-mono uppercase tracking-[0.3em] text-text-secondary hover:text-primary disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-200"
      >
        Next <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
      </button>
    </nav>
  );
};

export default Pagination;
