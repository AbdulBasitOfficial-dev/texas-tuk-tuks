import {Dispatch, SetStateAction, useState} from 'react';
import './table.css';
import {
    ColumnDef,
    ColumnResizeDirection,
    ColumnResizeMode,
    FilterFn,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    useReactTable,
} from '@tanstack/react-table';
import {rankItem} from '@tanstack/match-sorter-utils';

type DataTableProps<T> = {
    globalFilter?: string;
    setGlobalFilter?: Dispatch<SetStateAction<string>>;
    columns: ColumnDef<T>[];
    data: T[];
    pageSize?: number;
};

const fuzzyFilter: FilterFn<unknown> = (row, columnId, value, addMeta) => {
    const itemRank = rankItem(row.getValue(columnId), value);
    addMeta({
        itemRank,
    });

    return itemRank.passed;
};

export function Table<T>({
                             globalFilter,
                             setGlobalFilter,
                             data,
                             columns
                         }: DataTableProps<T>) {
    const [columnResizeMode] = useState<ColumnResizeMode>('onChange');
    const [columnResizeDirection] = useState<ColumnResizeDirection>('ltr');
    const table = useReactTable({
        data,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        columns: columns as ColumnDef<unknown, any>[],
        debugTable: true,
        filterFns: {
            fuzzy: fuzzyFilter,
        },
        // Column Resize
        columnResizeMode,
        columnResizeDirection,
        state: {
            globalFilter,
        },
        onGlobalFilterChange: setGlobalFilter,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        globalFilterFn: fuzzyFilter,
    });

    return (
        <div className="fill-available bg-white border border-gray-100 rounded-xl pt-5">
            <div
                className="scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent overflow-auto">
                <table className="w-[1140px] lg:w-full">
                    <thead className="">
                    {table.getHeaderGroups().map((headerGroup) => (
                        <tr key={`${headerGroup.id}+${Date.now()}`}>
                            {headerGroup.headers.map((header) => {
                                return (
                                    <th
                                        key={`${header.id}-${Date.now()}`}
                                        colSpan={header.colSpan}
                                        className={'text-left text-base h-sm pr-2.5'}
                                        style={{
                                            width: header.getSize(),
                                        }}
                                    >
                                        {header.isPlaceholder ? null : (
                                            <div className="mb-4">
                                                {flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                            </div>
                                        )}
                                    </th>
                                );
                            })}
                        </tr>
                    ))}
                    </thead>
                    <tbody className="">
                    {table.getRowModel().rows.map((row, idx) => {
                        return (
                            <tr key={`${row.id}*${Date.now()}`} className={idx%2 ===0 ?`bg-primary-alpha group`:'group'}>
                                {row.getVisibleCells().map((cell) => {
                                    return (
                                        <td key={`${cell.id}/${Date.now()}`} className={'p-md pt-2 pr-2 align-top'}>
                                            <div className="">
                                                {flexRender(
                                                    cell.column.columnDef.cell,
                                                    cell.getContext()
                                                )}
                                            </div>
                                        </td>
                                    );
                                })}
                            </tr>
                        );
                    })}
                    </tbody>
                </table>
                {!table.getRowModel().rows.length && (
                    <h1 className="font-semibold text-xl mt-12 w-full text-center">
                        Nothing here yet!
                    </h1>
                )}
            </div>
        </div>
    );
}
