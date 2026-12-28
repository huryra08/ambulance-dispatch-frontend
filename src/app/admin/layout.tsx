import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { DashboardShell } from "@/components/layout/dashboard-shell";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
	return (
		<DashboardShell profileHref="/admin/profile" sidebar={<AdminSidebar />}>
			{children}
		</DashboardShell>
	);
}
