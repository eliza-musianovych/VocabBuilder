import css from './WordsTable.module.css';

import {
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
  flexRender,
} from '@tanstack/react-table';

import 'react-circular-progressbar/dist/styles.css';

import clsx from 'clsx';

type WordsTableProps<TData> = {
  data: TData[];
  columns: ColumnDef<TData>[] ;
};

export default function WordsTable<TData>({ data, columns }: WordsTableProps<TData>) {
  
  const table = useReactTable<TData>({
    data: data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
      <div className={css.tableWrapper}>
        <table className={css.table}>
          <thead className={css.thead}>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className={css.th}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className={css.tbody}>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <td 
                  key={cell.id} 
                  className={clsx(
                    css.td,
                    cell.column.columnDef.meta?.align === 'center' && css.center
                    )}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
  );
}
