import PropTypes from 'prop-types';
import Icon from './Icon';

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

  const stepClass =
    "inline-flex items-center gap-2 min-h-[44px] px-2 text-primary font-medium disabled:opacity-40 disabled:cursor-not-allowed";

  return (
    <nav aria-label="Pages" className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2">
      <button type="button" onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} className={stepClass}>
        <Icon name="back" className="w-4 h-4" /> Newer
      </button>

      <div className="flex items-center gap-1">
        {pageNumbers.map((page, index) =>
          page === '...' ? (
            <span key={`ellipsis-${index}`} className="px-2 text-text-secondary">...</span>
          ) : (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              aria-label={`Page ${page}`}
              aria-current={currentPage === page ? "page" : undefined}
              className={`h-11 w-11 rounded-lg transition-colors ${
                currentPage === page ? "bg-accent text-accent-on font-medium" : "text-text-secondary hover:text-primary"
              }`}
            >
              {page}
            </button>
          )
        )}
      </div>

      <button type="button" onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} className={stepClass}>
        Older <Icon name="arrow" className="w-4 h-4" />
      </button>
    </nav>
  );
};

Pagination.propTypes = {
  currentPage: PropTypes.number.isRequired,
  totalPages: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
};

export default Pagination;
