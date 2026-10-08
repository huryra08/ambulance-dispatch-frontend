import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { MyRequestsTable } from "./my-requests-table";

export const metadata: Metadata = { title: "My Activity" };

export default function UserDashboardPage() {
	return (
		<div>
			<PageHeader
				title="My Activity"
				description="Every ambulance request you've made, and its live status."
				action={
					<Button asChild className="gap-2">
						<Link href="/dashboard/requests/new">
							<Plus className="h-4 w-4" /> Request an Ambulance
						</Link>
					</Button>
				}
			/>
			<MyRequestsTable />
		</div>
	);
}
