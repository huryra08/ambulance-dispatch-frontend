"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/shared/empty-state";
import { StatCard } from "@/components/shared/stat-card";
import { useDriverAssignedRequests } from "@/hooks/use-emergency-requests";
import { CheckCircle2, DollarSign, TrendingUp } from "lucide-react";

export function EarningsOverview() {
	const { data, isLoading } = useDriverAssignedRequests();

	if (isLoading || !data) return null;

	const completedTrips = data.data.filter((r) => r.status === "COMPLETED" && r.fareAmount != null);
	const totalEarnings = completedTrips.reduce((sum, r) => sum + Number(r.fareAmount ?? 0), 0);
	const averageFare = completedTrips.length > 0 ? totalEarnings / completedTrips.length : 0;

	const chartData = completedTrips
		.slice()
		.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
		.map((r) => ({
			date: new Date(r.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" }),
			fare: Number(r.fareAmount ?? 0),
		}));

	return (
		<div className="space-y-6">
			<div className="grid gap-4 sm:grid-cols-3">
				<StatCard title="Total Earnings" value={`৳${totalEarnings.toLocaleString()}`} icon={DollarSign} />
				<StatCard title="Completed Trips" value={completedTrips.length} icon={CheckCircle2} />
				<StatCard title="Average Fare" value={`৳${averageFare.toFixed(0)}`} icon={TrendingUp} />
			</div>

			<Card>
				<CardHeader>
					<CardTitle className="text-base">Fare per trip</CardTitle>
				</CardHeader>
				<CardContent className="h-80">
					{chartData.length === 0 ? (
						<EmptyState
							icon={DollarSign}
							title="No earnings yet"
							description="Complete your first trip to start seeing earnings here."
						/>
					) : (
						<ResponsiveContainer width="100%" height="100%">
							<BarChart data={chartData}>
								<CartesianGrid strokeDasharray="3 3" vertical={false} />
								<XAxis dataKey="date" tick={{ fontSize: 12 }} />
								<YAxis tick={{ fontSize: 12 }} />
								<Tooltip formatter={(value: number) => [`৳${value}`, "Fare"]} />
								<Bar dataKey="fare" fill="#4f46e5" radius={[4, 4, 0, 0]} />
							</BarChart>
						</ResponsiveContainer>
					)}
				</CardContent>
			</Card>
		</div>
	);
}
