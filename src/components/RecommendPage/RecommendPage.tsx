import css from './RecommendPage.module.css'
import React from 'react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useAppSelector } from '../../store/hooks';
import type { ColumnDef } from '@tanstack/react-table';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../auth/useAuth';
import type { Category, Word } from '../../types/wordTypes';
import { getAllWords } from '../../services/wordServices';
import Dashboard from '../Dashboard/Dashboard';
import WordsTable from '../WordsTable/WordsTable';
import PaginationComponent from '../PaginationComponent/PaginationComponent';
import AddToDictionary from '../AddToDictionary/AddToDictionary';

export default function RecommendPage () {
  const categories = useAppSelector((s) => s.categories.items);

  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState<Category | undefined>(undefined);
  const [isIrregular, setIsIrregular] = useState<boolean | undefined>(
    undefined
  );
  const [page, setPage] = useState(1);

  const { isAuthenticated } = useAuth();

  const { data, isSuccess } = useQuery({
    queryKey: ['words', keyword, category, isIrregular, page],
    queryFn: () => getAllWords(keyword, category, isIrregular, page),
    enabled: Boolean(isAuthenticated),
  }); 

  const isTablet = useMediaQuery('(min-width: 768px');

  const columns = React.useMemo<ColumnDef<Word>[]>(() => {
    const baseColumns: ColumnDef<Word>[] = [
      {
        accessorKey: 'en',
        header: () =>
          isTablet ? (
            <span className={css.headerWithIcon}>
              Word
              <svg width={28} height={28}>
                <use href="/sprite.svg#icon-united-kingdom" />
              </svg>
            </span>
          ) : (
            'Word'
          ),
      },
      {
        accessorKey: 'ua',
        header: () =>
          isTablet ? (
            <span className={css.headerWithIcon}>
              Translation
              <svg width={28} height={28}>
                <use href="/sprite.svg#icon-ukraine" />
              </svg>
            </span>
          ) : (
            'Translation'
          ),
      },
      {
        accessorKey: 'category',
        header: 'Category',
      },
      {
        id: 'actions',
        header: '',
        cell: ({ row }) => (
          <AddToDictionary 
          value={row.original._id} 
          isTablet={isTablet} 
          onSuccess={() => toast.success('Успішно додано')}
          />
        ),
      },
    ];

    return baseColumns;
  }, [isTablet]);

    return (
        <main className={css.main}>
        <Dashboard 
        type={'recommend'}
        categories={categories}
        setKeyword={setKeyword}
        setCategory={setCategory}
        category={category}
        setIsIrregular={setIsIrregular}
        />

        <div className={css.tableContainer}>
          {isSuccess && <WordsTable<Word> data={data?.results ?? []} columns={columns} />}
        </div>

        {data && <PaginationComponent page={page} setPage={setPage} totalPages={data?.totalPages} />}
        </main>
    )
}