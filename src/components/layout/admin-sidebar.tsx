"use client";

import { Ambulance, CreditCard, FileClock, LayoutDashboard, Settings2 } from "lucide-react";
import { DashboardSidebar, type SidebarNavItem } from "@/components/layout/dashboard-sidebar";

const ADMIN_NAV: SidebarNavItem[] = [
	{ href: "/admin", label: "Overview", icon: LayoutDashboard },
	{ href: "/admin/requests", label: "Dispatch Requests", icon: Ambulance },
	{ href: "/admin/payments", label: "Payments", icon: CreditCard },
	{ href: "/admin/manage", label: "Manage Resources", icon: Settings2 },
	{ href: "/admin/reports", label: "Reports & Audit Logs", icon: FileClock },
];

export function AdminSidebar() {
	return <DashboardSidebar items={ADMIN_NAV} sectionLabel="Admin" />;
}
