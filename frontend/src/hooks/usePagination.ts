interface UsePaginationInput {
  onPageChange: (page: number) => void;
  page: number;
  totalPages: number;
}

export const usePagination = ({ onPageChange, page, totalPages }: UsePaginationInput) => {
  const canGoNext = page < totalPages;
  const canGoPrevious = page > 1;

  return {
    canGoNext,
    canGoPrevious,
    nextPage: () => {
      if (canGoNext) {
        onPageChange(page + 1);
      }
    },
    previousPage: () => {
      if (canGoPrevious) {
        onPageChange(page - 1);
      }
    }
  };
};

