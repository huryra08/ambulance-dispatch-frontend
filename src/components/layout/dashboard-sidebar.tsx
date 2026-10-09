"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { Siren, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/stores/ui-store";

export interface SidebarNavItem {
	href: string;
	label: string;
	icon: LucideIcon;
}

export function DashboardSidebar({
	items,
	sectionLabel,
}: {
	items: SidebarNavItem[];
	sectionLabel: string;
}) {
	const pathname = usePathname();
	const { sidebarOpen, setSidebarOpen } = useUiStore();

	return (
		<>
			{sidebarOpen && (
				<div
					className="fixed inset-0 z-30 bg-black/40 md:hidden"
					onClick={() => setSidebarOpen(false)}
				/>
			)}

			<aside
				className={cn(
					"fixed inset-y-0 left-0 z-40 w-64 shrink-0 -translate-x-full border-r border-white/20 bg-[#054955] text-slate-50 transition-transform md:static md:translate-x-0",
					sidebarOpen && "translate-x-0",
				)}
			>
				<div className="flex h-16 items-center justify-between border-b border-white/20 px-4">
					<Link href="/" className="flex items-center gap-2 font-bold text-white">
						<span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
							<Siren className="h-4 w-4" />
						</span>
						Emergency Ambulance Dispatch
					</Link>
					<button
						className="text-slate-300 transition-colors hover:text-white md:hidden"
						onClick={() => setSidebarOpen(false)}
						aria-label="Close menu"
					>
						<X className="h-5 w-5" />
					</button>
				</div>

				<p className="px-4 pt-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
					{sectionLabel}
				</p>

				<nav className="space-y-1 p-3">
					{items.map((item) => {
						const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
						const Icon = item.icon;
						return (
							<Link
								key={item.href}
								href={item.href}
								onClick={() => setSidebarOpen(false)}
								className={cn(
									"flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
									isActive
										? "bg-primary text-primary-foreground"
										: "text-slate-100 hover:bg-white/10 hover:text-white",
								)}
							>
								<Icon className="h-4 w-4" />
								{item.label}
							</Link>
						);
					})}
				</nav>
			</aside>
		</>
	);
}
