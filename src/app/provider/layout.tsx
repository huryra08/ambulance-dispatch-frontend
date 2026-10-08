import { DashboardHeader } from "@/components/layout/dashboard-header";
import { ProviderSidebar } from "@/components/layout/provider-sidebar";

export default function ProviderLayout({ children }: { children: React.ReactNode }) {
	return (
		<div className="flex min-h-screen">
			<ProviderSidebar />
			<div className="flex min-w-0 flex-1 flex-col">
				<DashboardHeader profileHref="/provider/profile" />
				<main className="flex-1 p-4 md:p-6">{children}</main>
			</div>
		</div>
	);
}
