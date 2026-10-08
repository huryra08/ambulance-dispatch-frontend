import { DashboardHeader } from "@/components/layout/dashboard-header";
import { UserSidebar } from "@/components/layout/user-sidebar";

export default function UserDashboardLayout({ children }: { children: React.ReactNode }) {
	return (
		<div className="flex min-h-screen">
			<UserSidebar />
			<div className="flex min-w-0 flex-1 flex-col">
				<DashboardHeader profileHref="/dashboard/profile" />
				<main className="flex-1 p-4 md:p-6">{children}</main>
			</div>
		</div>
	);
}
