import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { ProviderTasks } from "./provider-tasks";

export const metadata: Metadata = { title: "My Tasks" };

export default function ProviderTasksPage() {
	return (
		<div>
			<PageHeader title="My Tasks" description="Trips currently assigned to you, in real time." />
			<ProviderTasks />
		</div>
	);
}
