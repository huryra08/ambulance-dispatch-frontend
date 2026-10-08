import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { PaymentsTable } from "./payments-table";

export const metadata: Metadata = { title: "Payment History" };

export default function PaymentsPage() {
	return (
		<div>
			<PageHeader title="Payment History" description="Every payment you've made for your ambulance trips." />
			<PaymentsTable />
		</div>
	);
}
