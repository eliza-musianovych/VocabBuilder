import clsx from 'clsx';
import css from './Pagination.module.css'
import { useEffect } from 'react';
import usePagination from '@mui/material/usePagination';
import { HiChevronRight } from "react-icons/hi";
import { HiChevronLeft } from "react-icons/hi";
import { HiChevronDoubleRight } from "react-icons/hi";
import { HiChevronDoubleLeft } from "react-icons/hi";

type PaginationComponentProps = {
    page: number;
    setPage: (page: number) => void;
    totalPages: number;
};

export default function PaginationComponent ({ page, setPage, totalPages }: PaginationComponentProps) {
    const { items } = usePagination({
        count: totalPages,
        page,
        onChange: (_event, value) => setPage(value),
    });

    const handlePageClick = (page: number | null) => {
  if (page !== null) {
    setPage(page);
  }
};

    return (
        <div className={css.pagination}>
            <button
            type='button'
            className={css.paginationBtn}
            onClick={() => setPage(1)}
            >
                <HiChevronDoubleLeft size={16} />
            </button>
            {items.map((item, index) => {
                if (item.type === 'page' && item.page !== null) {
                    return (
                        <button
                        key={index}
                        type='button'
                        className={clsx(css.paginationBtn, item.selected && css.selectedPage)}
                        onClick={() => handlePageClick(item.page)}
                        >
                            {item.page}
                        </button>
                    );
                } else if (item.type === 'previous') {
                    return (
                        <button
                        key={index}
                        disabled={page === 1}
                        onClick={() => setPage(page -1)}
                        className={css.paginationBtn}
                        >
                            <HiChevronLeft size={16} />
                        </button>
                    );
                } else if (item.type === 'next') {
                    return (
                        <button
                        key={index}
                        disabled={page === totalPages}
                        onClick={() => setPage(page + 1)}
                        className={css.paginationBtn}
                        >
                            <HiChevronRight size={16} />
                        </button>
                    );
                } else {
                    return (
                    <span
                    key={index}
                    className={css.ellipsis}
                    >
                        ...
                    </span>
                    );
                }
            })}
            <button
            type='button'
            className={css.paginationBtn}
            onClick={() => setPage(totalPages)}
            >
                <HiChevronDoubleRight size={16} />
            </button>
        </div>
    )
}