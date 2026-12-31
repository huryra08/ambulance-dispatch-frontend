"use client";

import { DataTable } from "@/components/shared/data-table";
import { StatusBadge } from "@/components/shared/status-badge";
import { useAllPayments } from "@/hooks/use-payments";

export function AdminPaymentsTable() {
	const { data, isLoading, isError } = useAllPayments();

	if (isLoading) {
		return (
			<output className="block py-8 text-center text-sm text-muted-foreground" aria-live="polite">
				Loading payments...
			</output>
		);
	}

	if (isError || !data) {
		return (
			<p className="text-sm text-destructive" role="alert">
				Could not load payments. Refresh the page and try again.
			</p>
		);
	}

	return (
		<DataTable
			data={data.data}
			emptyTitle="No payments found"
			emptyDescription="Payments for ambulance trips will appear here."
			columns={[
				{
					header: "Patient",
					cell: (payment) => payment.emergencyRequest?.patientName ?? "—",
				},
				{
					header: "Amount",
					cell: (payment) => `৳${Number(payment.amount).toLocaleString()} ${payment.currency}`,
				},
				{
					header: "Gateway",
					cell: (payment) => <StatusBadge status={payment.gateway} />,
				},
				{ header: "Status", cell: (payment) => <StatusBadge status={payment.status} /> },
				{
					header: "Paid At",
					cell: (payment) => (payment.paidAt ? new Date(payment.paidAt).toLocaleString() : "—"),
				},
				{ header: "Created", cell: (payment) => new Date(payment.createdAt).toLocaleString() },
			]}
		/>
	);
}
