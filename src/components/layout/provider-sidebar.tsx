"use client";

import { DollarSign, ListChecks, UserCircle } from "lucide-react";
import { DashboardSidebar, type SidebarNavItem } from "@/components/layout/dashboard-sidebar";

const PROVIDER_NAV: SidebarNavItem[] = [
	{ href: "/provider", label: "My Tasks", icon: ListChecks },
	{ href: "/provider/earnings", label: "Earnings", icon: DollarSign },
	{ href: "/provider/profile", label: "Profile & Availability", icon: UserCircle },
];

export function ProviderSidebar() {
	return <DashboardSidebar items={PROVIDER_NAV} sectionLabel="Driver" />;
}
