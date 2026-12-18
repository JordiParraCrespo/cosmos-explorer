import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@cosmos-explorer/ui/card";
import { DataTableSkeleton, type SkeletonColumn } from "@cosmos-explorer/ui/data-table";

import { TransactionsTableBody } from "@/components/transactions-table-body";
import { getServices } from "@/lib/services";
import type { TransactionSummary } from "@cosmos-explorer/core";

// Only the data load is guarded: JSX built inside `try` would look as if
// render errors were caught, which they are not (react-hooks/error-boundaries).
async function loadLatestTransactionSummarys(): Promise<TransactionSummary[] | null> {
  try {
    const { transactionService } = getServices();
    return await transactionService.getLatestTransactions(7);
  } catch {
    return null;
  }
}

export async function TransactionsTable() {
  const transactions = await loadLatestTransactionSummarys();

  if (transactions === null) {
    return (
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle>Latest Transactions</CardTitle>
          <Link
            href="/transactions"
            className="text-sm text-primary-soft hover:text-primary transition-colors"
          >
            See More
          </Link>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Transactions are temporarily unavailable.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle>Latest Transactions</CardTitle>
        <Link
          href="/transactions"
          className="text-sm text-primary-soft hover:text-primary transition-colors"
        >
          See More
        </Link>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <TransactionsTableBody transactions={transactions} />
        </div>
      </CardContent>
    </Card>
  );
}

const txSkeletonColumns: SkeletonColumn[] = [
  { key: "hash", header: "Hash", width: "w-28" },
  { key: "type", header: "Type", width: "w-24" },
  { key: "status", header: "Status", className: "hidden sm:table-cell", width: "w-16" },
  { key: "time", header: "Time", className: "text-right", width: "w-20" },
];

export function TransactionsTableSkeleton() {
  return <DataTableSkeleton title="Latest Transactions" columns={txSkeletonColumns} />;
}
