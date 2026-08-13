import { memo, useCallback } from 'react';

const Pagination = memo(({ pagination, onPageChange }) => {
  const { page, totalPages, total } = pagination;

  const handlePrev = useCallback(() => {
    if (page > 1) onPageChange(page - 1);
  }, [page, onPageChange]);

  const handleNext = useCallback(() => {
    if (page < totalPages) onPageChange(page + 1);
  }, [page, totalPages, onPageChange]);

  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-between mt-6">
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Showing page {page} of {totalPages} ({total} total)
      </p>
      <div className="flex gap-2">
        <button
          onClick={handlePrev}
          disabled={page <= 1}
          className="btn-secondary text-sm disabled:opacity-50"
        >
          Previous
        </button>
        <button
          onClick={handleNext}
          disabled={page >= totalPages}
          className="btn-secondary text-sm disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
});

Pagination.displayName = 'Pagination';
export default Pagination;
