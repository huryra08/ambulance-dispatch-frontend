import { DashboardShell } from "@/components/layout/dashboard-shell";
import { UserSidebar } from "@/components/layout/user-sidebar";

export default function UserDashboardLayout({ children }: { children: React.ReactNode }) {
	return (
		<DashboardShell profileHref="/dashboard/profile" sidebar={<UserSidebar />}>
			{children}
		</DashboardShell>
	);
}
