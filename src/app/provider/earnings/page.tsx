import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { EarningsOverview } from "./earnings-overview";

export const metadata: Metadata = { title: "My Earnings" };

export default function ProviderEarningsPage() {
	return (
		<div>
			<PageHeader title="Earnings" description="Your completed trips and the fares they generated." />
			<EarningsOverview />
		</div>
	);
}
