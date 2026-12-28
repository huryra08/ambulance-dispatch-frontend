import type { ReactNode } from "react";
import { DashboardHeader } from "@/components/layout/dashboard-header";

export function DashboardShell({
	children,
	profileHref,
	sidebar,
}: {
	children: ReactNode;
	profileHref: string;
	sidebar: ReactNode;
}) {
	return (
		<div className="flex min-h-screen bg-slate-50 text-slate-900">
			{sidebar}
			<div className="flex min-w-0 flex-1 flex-col">
				<DashboardHeader profileHref={profileHref} />
				<main className="flex-1 bg-slate-50 p-4 md:p-6">{children}</main>
			</div>
		</div>
	);
}
