import css from './DictionaryPage.module.css';

import { type ColumnDef } from '@tanstack/react-table';
import * as React from 'react';

import ActionBtn from '../ActionsBtn/ActionsBtn';
import Popover from '@mui/material/Popover';

import type { OwnWord } from '../../types/wordTypes';

import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  setCategories,
  setLoading,
  setError,
} from '../../store/categories/categoriesSlice';
import { getCategories, getUsersWords } from '../../services/wordServices';
import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { Category } from '../../types/wordTypes';
import WordsTable from '../WordsTable/WordsTable';
import { useAuth } from '../../auth/useAuth';
import PaginationComponent from '../PaginationComponent/PaginationComponent';
import useMediaQuery from '@mui/material/useMediaQuery';
import ProgressCell from '../ProgressCell/ProgressCell';
import Dashboard from '../Dashboard/Dashboard';
import English from '../English/English';

export default function DictionaryPage() {
  const dispatch = useAppDispatch();
  const categories = useAppSelector((s) => s.categories.items);

  const { user } = useAuth();

  useEffect(() => {
    if (!user || categories.length) return;
    const load = async () => {
      try {
        dispatch(setLoading(true));
        const data = await getCategories();
        dispatch(setCategories(data));
      } catch {
        dispatch(setError('Failed to load categories'));
      } finally {
        dispatch(setLoading(false));
      }
    };
    load();
  }, [categories.length, dispatch, user]);

  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState<Category | undefined>(undefined);
  const [isIrregular, setIsIrregular] = useState<boolean | undefined>(
    undefined
  );
  const [page, setPage] = useState(1);

  const { isAuthenticated } = useAuth();

  const { data, isSuccess } = useQuery({
    queryKey: ['words', keyword, category, isIrregular, page],
    queryFn: () => getUsersWords(keyword, category, isIrregular, page),
    enabled: Boolean(isAuthenticated),
  });

  const isTablet = useMediaQuery('(min-width: 768px');

  const [activeWord, setActiveWord] = useState<OwnWord | null>(null);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const openMenu = React.useCallback(
    (word: OwnWord, e: React.MouseEvent<HTMLButtonElement>) => {
      setAnchorEl(e.currentTarget);
      setActiveWord(word);
    },
    []
  );

  const closeMenu = () => {
    setAnchorEl(null);
    setActiveWord(null);
  };

  const open = Boolean(anchorEl && document.body.contains(anchorEl));

  const columns = React.useMemo<ColumnDef<OwnWord>[]>(() => {
    const baseColumns: ColumnDef<OwnWord>[] = [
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
        accessorKey: 'progress',
        header: 'Progress',
        cell: ({ row }) => (
          <ProgressCell 
          value={row.original.progress} 
          isTablet={isTablet}
          isTraining={false} 
          />
        ),
      },
      {
        id: 'actions',
        header: '',
        meta: { align: 'center' },
        cell: ({ row }) => (
          <button
            className={css.dotsBtn}
            onClick={(e) => openMenu(row.original, e)}
          >
            ...
          </button>
        ),
      },
    ];

    if (isTablet) {
      baseColumns.splice(2, 0, {
        accessorKey: 'category',
        header: 'Category',
      });
    }

    return baseColumns;
  }, [openMenu, isTablet]);

  return (
    <main className={css.main}>
      <Dashboard
        type={'dictionary'}
        categories={categories}
        setKeyword={setKeyword}
        setCategory={setCategory}
        category={category}
        setIsIrregular={setIsIrregular}
      />

      {isSuccess && (
        <div className={css.tableContainer}>
          <WordsTable<OwnWord> columns={columns} data={data.results} />
          {activeWord && <Popover
            open={open}
            anchorEl={anchorEl}
            onClose={closeMenu} 
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
          >
            <ActionBtn word={activeWord} onClose={closeMenu} />
          </Popover>}
        </div>
      )}

      {data && (
        <PaginationComponent
          page={page}
          setPage={setPage}
          totalPages={data?.totalPages}
        />
      )}
    </main>
  );
}
