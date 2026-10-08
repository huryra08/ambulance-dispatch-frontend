import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { DashboardHeader } from "@/components/layout/dashboard-header";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
	return (
		<div className="flex min-h-screen">
			<AdminSidebar />
			<div className="flex min-w-0 flex-1 flex-col">
				<DashboardHeader profileHref="/admin/profile" />
				<main className="flex-1 p-4 md:p-6">{children}</main>
			</div>
		</div>
	);
}
