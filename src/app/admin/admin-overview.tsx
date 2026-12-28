"use client";

import { Ambulance, BadgeCheck, Building2, DollarSign, Users } from "lucide-react";
import {
	Bar,
	BarChart,
	CartesianGrid,
	Cell,
	Pie,
	PieChart,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from "recharts";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useDashboardStats } from "@/hooks/use-admin";

const PRIORITY_COLORS: Record<string, string> = {
	CRITICAL: "var(--color-primary)",
	HIGH: "var(--color-ambulance-red)",
	MEDIUM: "var(--color-ambulance-teal)",
	LOW: "var(--color-ambulance-teal-light)",
};

function normalizeBreakdown(value: unknown, labelKey: "status" | "priority") {
	const entries: [string | undefined, unknown][] = Array.isArray(value)
		? value.map((entry) => [undefined, entry])
		: value && typeof value === "object"
			? Object.entries(value)
			: [];

	return entries.flatMap(([entryLabel, entryValue]) => {
		const entry =
			entryValue && typeof entryValue === "object" && !Array.isArray(entryValue)
				? (entryValue as Record<string, unknown>)
				: undefined;
		const label = typeof entry?.[labelKey] === "string" ? entry[labelKey] : entryLabel;
		const rawCount = entry ? entry.count : entryValue;
		const count =
			typeof rawCount === "number"
				? rawCount
				: typeof rawCount === "string" && rawCount.trim()
					? Number(rawCount)
					: Number.NaN;

		return typeof label === "string" && Number.isFinite(count) ? [{ label, count }] : [];
	});
}

export function AdminOverview() {
	const { data, isLoading } = useDashboardStats();
	const stats = data?.data;

	const statusData = normalizeBreakdown(stats?.requestsByStatus, "status").map(
		({ label: status, count }) => ({
			status,
			count,
		}),
	);
	const priorityData = normalizeBreakdown(stats?.requestsByPriority, "priority").map(
		({ label: priority, count }) => ({ priority, count }),
	);

	return (
		<div>
			<PageHeader
				title="Dashboard Overview"
				description="A real-time snapshot of the whole dispatch network."
			/>

			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				<StatCard title="Total Users" value={isLoading ? "..." : (stats?.totalUsers ?? 0)} icon={Users} />
				<StatCard
					title="Verified Drivers"
					value={isLoading ? "..." : `${stats?.verifiedDrivers ?? 0} / ${stats?.totalDrivers ?? 0}`}
					icon={BadgeCheck}
				/>
				<StatCard
					title="Available Ambulances"
					value={isLoading ? "..." : `${stats?.availableAmbulances ?? 0} / ${stats?.totalAmbulances ?? 0}`}
					icon={Ambulance}
				/>
				<StatCard
					title="Hospitals"
					value={isLoading ? "..." : (stats?.totalHospitals ?? 0)}
					icon={Building2}
				/>
			</div>

			<div className="mt-4 grid gap-4 sm:grid-cols-2">
				<StatCard
					title="Total Revenue"
					value={isLoading ? "..." : `৳${(stats?.totalRevenue ?? 0).toLocaleString()}`}
					icon={DollarSign}
				/>
				<StatCard
					title="Completed Trips"
					value={isLoading ? "..." : (stats?.completedTrips ?? 0)}
					icon={BadgeCheck}
				/>
			</div>

			<div className="mt-6 grid gap-4 lg:grid-cols-2">
				<Card>
					<CardHeader>
						<CardTitle className="text-base">Requests by Status</CardTitle>
					</CardHeader>
					<CardContent className="h-72">
						{!isLoading && statusData.length > 0 && (
							<ResponsiveContainer width="100%" height="100%">
								<BarChart data={statusData}>
									<CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" vertical={false} />
									<XAxis
										dataKey="status"
										tick={{ fontSize: 10, fill: "var(--color-muted-foreground)" }}
										interval={0}
										angle={-30}
										textAnchor="end"
										height={70}
									/>
									<YAxis
										allowDecimals={false}
										tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }}
									/>
									<Tooltip />
									<Bar dataKey="count" fill="var(--color-ambulance-red)" radius={[8, 8, 0, 0]} />
								</BarChart>
							</ResponsiveContainer>
						)}
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<CardTitle className="text-base">Requests by Priority</CardTitle>
					</CardHeader>
					<CardContent className="h-72">
						{!isLoading && priorityData.length > 0 && (
							<ResponsiveContainer width="100%" height="100%">
								<PieChart>
									<Pie
										data={priorityData}
										dataKey="count"
										nameKey="priority"
										innerRadius={50}
										outerRadius={90}
									>
										{priorityData.map((entry) => (
											<Cell key={entry.priority} fill={PRIORITY_COLORS[entry.priority] ?? "#94a3b8"} />
										))}
									</Pie>
									<Tooltip />
								</PieChart>
							</ResponsiveContainer>
						)}
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
