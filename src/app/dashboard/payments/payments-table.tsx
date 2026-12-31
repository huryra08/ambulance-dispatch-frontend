"use client";

import { DataTable } from "@/components/shared/data-table";
import { StatusBadge } from "@/components/shared/status-badge";
import { useMyPayments } from "@/hooks/use-payments";

export function PaymentsTable() {
	const { data, isLoading } = useMyPayments();

	if (isLoading || !data) return null;

	return (
		<DataTable
			data={data.data}
			emptyTitle="No payments yet"
			emptyDescription="Payments you make for completed trips will show up here."
			columns={[
				{ header: "Amount", cell: (p) => `৳${Number(p.amount).toLocaleString()} ${p.currency}` },
				{
					header: "Gateway",
					cell: (p) => (
						<StatusBadge
							status={p.gateway}
							label={p.gateway === "CASH" && p.status === "PAID" ? "Paid in cash" : p.gateway}
						/>
					),
				},
				{ header: "Status", cell: (p) => <StatusBadge status={p.status} /> },
				{ header: "Paid At", cell: (p) => (p.paidAt ? new Date(p.paidAt).toLocaleString() : "—") },
				{ header: "Created", cell: (p) => new Date(p.createdAt).toLocaleString() },
			]}
		/>
	);
}
