"use client";

import type { LucideIcon } from "lucide-react";
import { Siren, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/stores/ui-store";

export interface SidebarNavItem {
	href: string;
	label: string;
	icon: LucideIcon;
}

export function DashboardSidebar({ items, sectionLabel }: { items: SidebarNavItem[]; sectionLabel: string }) {
	const pathname = usePathname();
	const { sidebarOpen, setSidebarOpen } = useUiStore();

	return (
		<>
			{sidebarOpen && (
				<button
					type="button"
					className="fixed inset-0 z-30 cursor-default border-0 bg-black/40 p-0 md:hidden"
					onClick={() => setSidebarOpen(false)}
					aria-label="Close navigation menu"
				/>
			)}

			<aside
				className={cn(
					"fixed inset-y-0 left-0 z-40 w-64 shrink-0 -translate-x-full border-r border-slate-200 bg-white text-slate-900 shadow-lg shadow-slate-900/5 transition-transform md:sticky md:top-0 md:h-screen md:translate-x-0 md:shadow-none",
					sidebarOpen && "translate-x-0",
				)}
			>
				<div className="flex h-16 items-center justify-between border-b border-slate-200 px-4">
					<Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
						<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-600 text-white">
							<Siren className="h-4 w-4" />
						</span>
						<span className="text-xs leading-tight sm:text-sm">Emergency Ambulance Dispatch</span>
					</Link>
					<button
						type="button"
						className="rounded-md p-1 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 md:hidden"
						onClick={() => setSidebarOpen(false)}
						aria-label="Close menu"
					>
						<X className="h-5 w-5" />
					</button>
				</div>

				<p className="px-4 pt-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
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
									"flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
									isActive
										? "bg-primary text-primary-foreground shadow-sm"
										: "text-slate-700 hover:bg-slate-100 hover:text-slate-950",
								)}
								aria-current={isActive ? "page" : undefined}
							>
								<Icon
									className={cn("h-4 w-4", isActive ? "text-primary-foreground" : "text-ambulance-teal")}
								/>
								{item.label}
							</Link>
						);
					})}
				</nav>
			</aside>
		</>
	);
}
