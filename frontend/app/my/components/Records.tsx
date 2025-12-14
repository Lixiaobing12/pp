'use client';
import {
    ColumnDef,
    flexRender,
    getCoreRowModel,
    useReactTable,
} from "@tanstack/react-table"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAtomValue } from "jotai";
import { useStakeOrders } from "@/common/hooks/useStakeOrders";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, Loader } from "lucide-react";
import { Button } from "@/components/ui/button";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { useClient, useSignMessage, useWriteContract } from "wagmi";
import mainerAbi from "@/lib/abis/mainer.json";
import { waitForTransactionReceipt } from "viem/actions";
import { useToast } from "@/hooks/use-toast";
import useSWR from "swr";
import { useAppInfo } from "@/hooks/useAppInfo";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[]
    data: TData[]
}

type ItemType = {
    "ID": number,
    "CreatedAt": string,
    "UpdatedAt": string,
    "dataType": string,
    "userAddr": string,
    "symbol": string,
    "detail": string,
    "remark": string
}
function DataTable<TData, TValue>({
    columns,
    data
}: DataTableProps<TData, TValue>) {
    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        enableColumnPinning: true
    });
    return (
        <div className="custom-scrollbar overflow-auto h-[300px] w-full">
            <Table rootClassName="min-w-full">
                <TableHeader>
                    {table.getHeaderGroups().map((headerGroups) => (
                        <TableRow key={headerGroups.id}>
                            {headerGroups.headers.map(header => (
                                <TableHead key={header.id}>
                                    {flexRender(header.column.columnDef.header, header.getContext())}
                                </TableHead>
                            ))}
                        </TableRow>
                    ))}
                </TableHeader>
                <TableBody>
                    {table.getRowModel().rows.length ? (
                        table.getRowModel().rows.map((row) => (
                            <TableRow key={row.id}>
                                {row.getVisibleCells().map((cell) => (
                                    <TableCell key={cell.id}>
                                        {flexRender(
                                            cell.column.columnDef.cell,
                                            cell.getContext()
                                        )}
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))
                    ) : (<TableRow>
                        <TableCell
                            colSpan={columns.length}
                            className="h-24 text-center"
                        >
                            No results.
                        </TableCell>
                    </TableRow>)}
                </TableBody>
            </Table>
        </div>
    )
}

const columns: ColumnDef<ItemType>[] = [
    {
        accessorKey: "ID",
        header: "ID",
    },
    {
        accessorKey: "Symbol",
        header: "symbol",
        cell: ({ row }) => (
            <span className={`px-2 py-1 rounded-full $"text-[#da9e90]"}`}>{row.original.symbol === "0" ? "FUST" : row.original.symbol === "1" ? "POS" : "Bond"}</span>
        )
    },
    {
        accessorKey: "detail",
        header: "Detail",
    },
    {
        accessorKey: "dataType",
        header: "Type",
        cell: ({ row }) => {
            switch (row.original.dataType) {
                case '0': return <span>Sign-in reward contribution value</span>;
                case '1': return <span>Consumption value for redemption of the Golden Magic Box</span>
                case '2': return <span>Redeem the magic box to issue POS</span>
                case '3': return <span>On-chain staking consumes FUST</span>
                case '4': return <span>Re-investment consumption FUST</span>
                case '5': return <span>Release the redemption of FUST</span>
                case '6': return <span>Contribution value of the expiration bonus</span>
                case '7': return <span>Buy FUST</span>
                case '8': return <span>Sell FUST</span>
                case '9': return <span>Static earnings FUST</span>
                case '10': return <span>Dynamic earnings FUST</span>
                case '11': return <span>Static earnings POS</span>
            }
        }
    },
    {
        accessorKey: "CreatedAt",
        header: "Time",
        cell: ({ row }) => dayjs(row.original.CreatedAt).format("MMM DD, HH:mm"),
    }
]

export const Records = ({ symbol }: { symbol: '0' | '1' | '2' }) => {
    const [userInfo] = useAppInfo();
    const [data, setData] = useState<ItemType[]>([]);

    useEffect(() => {
        if (userInfo && symbol) {
            fetch('/web/poseidonUserDataDetail/getPoseidonUserDataDetailList', {
                method: 'POST',
                headers: {
                    'x-token': localStorage.getItem('token') || '',
                },
                body: JSON.stringify({
                    userAddr: userInfo?.userAddr,
                    page: 1,
                    pageSize: 99,
                    symbol: symbol
                })
            }).then(res => res.json()).then(res => {
                if (res.code === 0 && res.data) {
                    setData(res.data.list)
                }
            })
        }
    }, [userInfo, symbol])
    return (
        <DataTable data={data} columns={[...columns, {
            accessorKey: "action",
            header: "Action",
            cell: ({ row }) => {

                const details = row.original.remark.split(',');

                return <Dialog>
                    <DialogTrigger>
                        <div className="underline cursor-pointer text-[#ec502c]">see more</div>
                    </DialogTrigger>
                    <DialogContent className="bg-content w-[90vw] rounded-2xl border-0 custom-scrollbar">
                        <DialogHeader>
                            <DialogTitle />
                        </DialogHeader>
                        <div className="overflow-x-auto">
                            {
                                details.length ? <ol className="text-xs space-y-4">
                                    {details.map((item, index) => <li key={index}>{item}</li>)}
                                </ol> : <div className="text-center">No details</div>
                            }
                        </div>
                    </DialogContent>
                </Dialog>
            }
        }]} />
    )
}