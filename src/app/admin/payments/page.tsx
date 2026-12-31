import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { AdminPaymentsTable } from "./payments-table";

export const metadata: Metadata = { title: "Payments" };

export default function AdminPaymentsPage() {
	return (
		<div>
			<PageHeader title="Payments" description="Review payment activity for ambulance trips." />
			<AdminPaymentsTable />
		</div>
	);
}
