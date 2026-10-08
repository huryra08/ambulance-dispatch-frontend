"use client";

import Link from "next/link";
import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/shared/data-table";
import { StatusBadge } from "@/components/shared/status-badge";
import { useMyRequests } from "@/hooks/use-emergency-requests";

export function MyRequestsTable() {
	const { data, isLoading } = useMyRequests();

	if (isLoading || !data) return null;

	return (
		<DataTable
			data={data.data}
			emptyTitle="No requests yet"
			emptyDescription="When you need an ambulance, request one and track it here in real time."
			columns={[
				{ header: "Patient", cell: (r) => r.patientName },
				{ header: "Pickup", cell: (r) => r.pickupAddress },
				{ header: "Priority", cell: (r) => <StatusBadge status={r.priority} /> },
				{ header: "Status", cell: (r) => <StatusBadge status={r.status} /> },
				{ header: "Requested", cell: (r) => new Date(r.createdAt).toLocaleString() },
				{
					header: "",
					cell: (r) => (
						<Button asChild size="sm" variant="ghost" className="gap-1">
							<Link href={`/dashboard/requests/${r.id}`}>
								<Eye className="h-3.5 w-3.5" /> View
							</Link>
						</Button>
					),
				},
			]}
		/>
	);
}
