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
interface UserReward {
    fustTotalReward: number;
    fustPendingReward: number;
    fustStakeReward: number;
    fustTrendReward: number;
    fustBoxReward: number;
    posTotalReward: number;
    posPendingReward: number;
    posStakeReward: number;
    posTrendReward: number;
    posBoxReward: number;
    presaledReward: number;
}

interface UserData extends UserReward {
    ID: number;
    CreatedAt: string; // 或使用 Date 类型，需实际转换
    UpdatedAt: string; // 或使用 Date 类型
    identity: string;
    userCode: string;
    userAddr: `0x${string}`; // 以太坊地址格式
    parentAddr: `0x${string}` | null; // 可能为空
    level: number;
    nickname: string | null; // 可能为空
    avatar: string | null; // 可能为空
    directCount: number;
    teamCount: number;
    selfhash: number;
    teamhash: number;
    contributeValue: number;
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
        <div className="custom-scrollbar overflow-auto max-h-[300px] w-full">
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

const columns: ColumnDef<UserData>[] = [
    {
        accessorKey: "userAddr",
        header: "Wallet",
        cell: ({ row }) => (
            <span>{row.original.userAddr.replace(/^(.{6}).*(.{4})$/, "$1...$2")}</span>
        )
    },
    {
        accessorKey: "parentAddr",
        header: "Parent",
        cell: ({ row }) => (
            <span>{row.original.parentAddr?.replace(/^(.{6}).*(.{4})$/, "$1...$2")}</span>
        )
    },
    {
        header: "Self Hash",
        accessorFn: (row) => Number(row.selfhash).toFixed(2)
    },
    {
        header: "Team Hash",
        accessorFn: (row) => Number(row.teamhash).toFixed(2)
    },
    {
        header: "Level",
        accessorKey: "level"
    },
    {
        accessorKey: "CreatedAt",
        header: "Bind time",
        cell: ({ row }) => dayjs(row.original.CreatedAt).format("MMM DD, HH:mm"),
    }
]

export const SubRecord = () => {
    const { data: invitationList } = useSWR(
        "/web/appUser/getAllSubordinates",
        (url) => fetch(url, {
            method: "POST",
            headers: {
                'x-token': localStorage.getItem('token') || ''
            },
            body: JSON.stringify({
                page: 1,
                pageSize: 99
            })
        }).then(res => res.json())
    );
    return (
        <DataTable data={invitationList?.data?.list || []} columns={columns} />
    )
}