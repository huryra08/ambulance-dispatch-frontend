import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { ManageTabs } from "./manage-tabs";

export const metadata: Metadata = { title: "Manage Resources" };

export default function ManageResourcesPage({
	searchParams,
}: {
	searchParams: { tab?: string };
}) {
	return (
		<div>
			<PageHeader
				title="Manage Resources"
				description="Create and oversee hospitals, ambulances, drivers, and user accounts."
			/>
			<ManageTabs defaultTab={searchParams.tab ?? "hospitals"} />
		</div>
	);
}
