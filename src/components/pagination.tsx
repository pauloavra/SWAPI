import { getPaginationItems } from '../lib/pagination';

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

const buttonBaseClass =
  'inline-flex h-10 min-w-10 items-center justify-center rounded-md border bg-white px-4 text-sm font-medium text-gray-700 transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black/30';

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const items = getPaginationItems(currentPage, totalPages);

  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Pagination"
      className="w-full bg-gray-100 px-4 py-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="flex flex-1">
          <button
            type="button"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`${buttonBaseClass} border-gray-300 ${
              currentPage === 1
                ? 'cursor-not-allowed opacity-70'
                : 'cursor-pointer'
            }`}
          >
            Previous
          </button>
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          {items.map((item, index) => {
            if (item === 'gap') {
              return (
                <span
                  key={`gap-${index}`}
                  className="inline-flex h-10 items-center px-1 text-sm text-gray-500"
                >
                  ...
                </span>
              );
            }

            const isCurrent = item === currentPage;

            return (
              <button
                key={item}
                type="button"
                onClick={() => onPageChange(item)}
                aria-current={isCurrent ? 'page' : undefined}
                className={`${buttonBaseClass} ${
                  isCurrent
                    ? 'border-black ring-1 ring-black'
                    : 'border-gray-300 cursor-pointer'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="flex flex-1 justify-end">
          <button
            type="button"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`${buttonBaseClass} border-gray-300 ${
              currentPage === totalPages
                ? 'cursor-not-allowed opacity-70'
                : 'cursor-pointer'
            }`}
          >
            Next
          </button>
        </div>
      </div>
    </nav>
  );
}
