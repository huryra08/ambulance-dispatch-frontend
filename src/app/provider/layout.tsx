import { DashboardShell } from "@/components/layout/dashboard-shell";
import { ProviderSidebar } from "@/components/layout/provider-sidebar";

export default function ProviderLayout({ children }: { children: React.ReactNode }) {
	return (
		<DashboardShell profileHref="/provider/profile" sidebar={<ProviderSidebar />}>
			{children}
		</DashboardShell>
	);
}
