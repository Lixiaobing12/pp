"use client";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAtomValue } from "jotai";
import { useStakeOrders } from "@/common/hooks/useStakeOrders";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { OrdersType } from "@/common/store";
import { ChevronLeft, Loader } from "lucide-react";
import { Button } from "@/components/ui/button";
import dayjs from "dayjs";
import { useState } from "react";
import { useClient, useSignMessage, useWriteContract } from "wagmi";
import mainerAbi from "@/lib/abis/mainer.json";
import { waitForTransactionReceipt } from "viem/actions";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
}

function DataTable<TData, TValue>({
  columns,
  data,
}: DataTableProps<TData, TValue>) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    enableColumnPinning: true,
  });
  return (
    <div className="custom-scrollbar overflow-x-auto p-4 ">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroups) => (
            <TableRow key={headerGroups.id}>
              {headerGroups.headers.map((header) => (
                <TableHead key={header.id}>
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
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
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}

const columns: ColumnDef<OrdersType>[] = [
  {
    accessorKey: "ID",
    header: "ID",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <span
        className={`px-2 py-1 rounded-full ${row.original.status === "1" ? "text-[#FF8F39]" : "text-[#da9e90]"
          }`}
      >
        {row.original.status === "1" ? "Staking" : "Cancelled"}
      </span>
    ),
  },
  {
    accessorKey: "stakeType",
    header: "Type",
  },
  {
    accessorKey: "stakeAmount",
    header: "Amount",
  },
  {
    accessorKey: "stakeAt",
    header: "Stake At",
    cell: ({ row }) => dayjs(row.original.stakeAt).format("MM DD, HH:mm"),
  },
  {
    accessorKey: "extraUnstakeAt",
    header: "Expected unstake at",
    cell: ({ row }) =>
      row.original.expectedUnstakeAt
        ? dayjs(row.original.expectedUnstakeAt).format("MM DD, HH:mm")
        : "",
  },
  {
    accessorKey: "extraUnstakeAt",
    header: "Actual unstake at",
    cell: ({ row }) =>
      row.original.extraUnstakeAt
        ? dayjs(row.original.extraUnstakeAt).format("MM DD, HH:mm")
        : "Staking",
  },
  {
    accessorKey: "outputFustAmount",
    header: "Fust Interest",
    cell: ({ row }) => Number(row.original.outputFustAmount).toFixed(4),
  },
  {
    accessorKey: "outputPosAmount",
    header: "Pos Interest",
    cell: ({ row }) => Number(row.original.outputPosAmount).toFixed(4),
  },
];

const Unstake = ({ row }: { row: OrdersType }) => {
  const [loading, setLoading] = useState(false);
  const { writeContractAsync } = useWriteContract();
  const client = useClient();
  const { toast } = useToast();
  const { signMessageAsync } = useSignMessage();
  const handleUnstake = async () => {
    setLoading(true);
    try {
      if (row.onChain) {
        const hash = await writeContractAsync({
          address: process.env.NEXT_PUBLIC_POSEIDON_MAINER as `0x${string}`,
          abi: mainerAbi,
          functionName: "unStake",
          args: [row.stakeId],
        });
        await waitForTransactionReceipt(client!, { hash });
        toast({
          title: "Success",
          description: "Unstake successfully",
        });
        setLoading(false);
      } else {
        await signMessageAsync({ message: `Unstake ${row.stakeId}` });
        fetch("/web/poseidonStakeOrder/unstakeReinvestPoseidonStakeOrder", {
          method: "POST",
          headers: {
            "x-token": localStorage.getItem("token") || "",
          },
          body: JSON.stringify({
            stakeId: row.stakeId.toString(),
          }),
        })
          .then((res) => res.json())
          .then((res) => {
            if (res.code === 0) {
              toast({
                title: "Success",
                description: "Unstake successfully",
              });
            } else {
              toast({
                title: "Error",
                description: "Unstake failed, please try again later.",
                variant: "destructive",
              });
            }
            setLoading(false);
          });
      }
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };
  return (
    <Button
      disabled={row.status !== "1" || loading}
      className={cn("bg-[#FF8F39] h-9 text-sm w-20", { 'hidden': dayjs().isBefore(dayjs(row.extraUnstakeAt)) })}
      onClick={handleUnstake}
    >
      {loading ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : "UnStake"}
    </Button>
  );
};
export const UnstakePage = () => {
  const { orderslist } = useStakeOrders({ status: "1" });
  const navigate = useRouter();

  return (
    <div className="h-screen">
      <div className="flex bg-gradient-to-r from-[#EC502C] to-[#FF8F39] p-[12px_16px] text-white mb-4">
        <div className="flex flex-col">
          <div className="flex gap-3 items-center">
            <ChevronLeft strokeWidth={1} onClick={() => navigate.back()} />
            <span className="text-[#f5f5f5] text-xl font-medium">UnStake</span>
          </div>
          <p className="text-sm mt-2">
            Unstake your tokens from the staking pool at any time.
          </p>
        </div>
      </div>
      <DataTable
        data={orderslist}
        columns={[
          ...columns,
          {
            accessorKey: "Action",
            header: "Action",
            enablePinning: true,
            cell: ({ row }) => <Unstake row={row.original} />,
          },
        ]}
      />
    </div>
  );
};
