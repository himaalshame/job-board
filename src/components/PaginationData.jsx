import React from 'react'

const PaginationData = ({ currentPage, totalPages, onPageChange }) => {
    if (totalPages <= 1) return null;

    const getPageNumbers = () => {
        const pages = [];
        const maxVisiblePages = 5;

        if (totalPages <= maxVisiblePages) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            if (currentPage <= 3) {
                for (let i = 1; i <= 4; i++) pages.push(i);
                pages.push('...');
                pages.push(totalPages);
            } else if (currentPage >= totalPages - 2) {
                pages.push(1);
                pages.push('...');
                for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
            } else {
                pages.push(1);
                pages.push('...');
                for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
                pages.push('...');
                pages.push(totalPages);
            }
        }
        return pages;
    };

    return (
        <div className="mt-8 sm:mt-12 px-4 sm:px-0">
            <nav aria-label="Page navigation">
                <ul className="flex -space-x-px text-xs sm:text-sm justify-center">
                    <li>
                        <button
                            onClick={() => onPageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="flex items-center justify-center px-2 sm:px-3 h-8 sm:h-10 ms-0 leading-tight text-gray-500 bg-white border border-gray-300 rounded-s-lg hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <span className="hidden sm:inline">Previous</span>
                            <svg className="w-4 h-4 sm:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                    </li>
                    {getPageNumbers().map((page, index) => (
                        <li key={index}>
                            {page === '...' ? (
                                <span className="flex items-center justify-center text-xs sm:text-sm w-8 sm:w-10 h-8 sm:h-10 text-gray-500 bg-white border border-gray-300">
                                    ...
                                </span>
                            ) : (
                                <button
                                    onClick={() => onPageChange(page)}
                                    className={`flex items-center justify-center text-xs sm:text-sm w-8 sm:w-10 h-8 sm:h-10 leading-tight ${
                                        currentPage === page
                                            ? "text-white bg-blue-600 border border-blue-600"
                                            : "text-gray-500 bg-white border border-gray-300 hover:bg-gray-100"
                                    }`}
                                >
                                    {page}
                                </button>
                            )}
                        </li>
                    ))}
                    <li>
                        <button
                            onClick={() => onPageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className="flex items-center justify-center px-2 sm:px-3 h-8 sm:h-10 leading-tight text-gray-500 bg-white border border-gray-300 rounded-e-lg hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <span className="hidden sm:inline">Next</span>
                            <svg className="w-4 h-4 sm:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </li>
                </ul>
            </nav>
        </div>
    )
}

export default PaginationData