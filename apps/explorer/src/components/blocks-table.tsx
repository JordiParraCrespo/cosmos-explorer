import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@cosmos-explorer/ui/card";
import { DataTableSkeleton, type SkeletonColumn } from "@cosmos-explorer/ui/data-table";

import { BlocksTableBody } from "@/components/blocks-table-body";
import { getServices } from "@/lib/services";
import type { Block } from "@cosmos-explorer/core";

// Only the data load is guarded: JSX built inside `try` would look as if
// render errors were caught, which they are not (react-hooks/error-boundaries).
async function loadLatestBlocks(): Promise<Block[] | null> {
  try {
    const { blockService } = getServices();
    return await blockService.getLatestBlocks(7);
  } catch {
    return null;
  }
}

export async function BlocksTable() {
  const blocks = await loadLatestBlocks();

  if (blocks === null) {
    return (
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle>Latest Blocks</CardTitle>
          <Link
            href="/blocks"
            className="text-sm text-primary-soft hover:text-primary transition-colors"
          >
            See More
          </Link>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Blocks are temporarily unavailable.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle>Latest Blocks</CardTitle>
        <Link
          href="/blocks"
          className="text-sm text-primary-soft hover:text-primary transition-colors"
        >
          See More
        </Link>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <BlocksTableBody blocks={blocks} />
        </div>
      </CardContent>
    </Card>
  );
}

const blockSkeletonColumns: SkeletonColumn[] = [
  { key: "height", header: "Height", width: "w-16" },
  { key: "proposer", header: "Proposer", className: "hidden md:table-cell", width: "w-32" },
  { key: "hash", header: "Hash", className: "hidden sm:table-cell", width: "w-28" },
  { key: "txs", header: "Txs", width: "w-8" },
  { key: "time", header: "Time", className: "text-right", width: "w-20" },
];

export function BlocksTableSkeleton() {
  return <DataTableSkeleton title="Latest Blocks" columns={blockSkeletonColumns} />;
}
