"use client";

import { CreditCard, LayoutDashboard, UserCircle } from "lucide-react";
import { DashboardSidebar, type SidebarNavItem } from "@/components/layout/dashboard-sidebar";

const USER_NAV: SidebarNavItem[] = [
	{ href: "/dashboard", label: "My Activity", icon: LayoutDashboard },
	{ href: "/dashboard/payments", label: "Payments", icon: CreditCard },
	{ href: "/dashboard/profile", label: "Profile & Settings", icon: UserCircle },
];

export function UserSidebar() {
	return <DashboardSidebar items={USER_NAV} sectionLabel="My Account" />;
}
