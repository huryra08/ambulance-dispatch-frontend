import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { NewRequestWizard } from "./new-request-wizard";

export const metadata: Metadata = { title: "Request an Ambulance" };

export default function NewRequestPage() {
	return (
		<div>
			<PageHeader title="Request an Ambulance" description="Tell us who needs help and where to find them." />
			<NewRequestWizard />
		</div>
	);
}
