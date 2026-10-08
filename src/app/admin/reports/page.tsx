import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { AuditLogTable } from "./audit-log-table";

export const metadata: Metadata = { title: "Reports & Audit Logs" };

export default function ReportsPage() {
	return (
		<div>
			<PageHeader
				title="Reports & Audit Logs"
				description="A complete, append-only trail of every critical action across the platform."
			/>
			<AuditLogTable />
		</div>
	);
}
