"use client";

import { useSearchParams } from "next/navigation";
import { DataTable } from "@/components/shared/data-table";
import { PaginationControls } from "@/components/shared/pagination-controls";
import { useAuditLogs } from "@/hooks/use-admin";

export function AuditLogTable() {
	const searchParams = useSearchParams();
	const page = searchParams.get("page") ?? "1";

	const { data, isLoading } = useAuditLogs({ page, limit: "20" });

	if (isLoading || !data) return null;

	return (
		<div className="space-y-4">
			<DataTable
				data={data.data}
				emptyTitle="No audit log entries yet"
				emptyDescription="Actions like dispatch assignments, status changes, and payments will appear here."
				columns={[
					{ header: "Action", cell: (log) => log.action },
					{ header: "Entity", cell: (log) => log.entityType },
					{ header: "Message", cell: (log) => log.message },
					{ header: "Actor", cell: (log) => log.actor?.name ?? "System" },
					{ header: "When", cell: (log) => new Date(log.createdAt).toLocaleString() },
				]}
			/>
			{data.meta && <PaginationControls page={data.meta.page} totalPages={data.meta.totalPages} />}
		</div>
	);
}
