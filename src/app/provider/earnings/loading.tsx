import { Skeleton } from "@/components/ui/skeleton";

export default function EarningsLoading() {
	return (
		<div className="space-y-6">
			<Skeleton className="h-8 w-40" />
			<div className="grid gap-4 sm:grid-cols-3">
				{["total", "paid", "pending"].map((key) => (
					<Skeleton key={key} className="h-24 rounded-lg" />
				))}
			</div>
			<Skeleton className="h-80 rounded-lg" />
		</div>
	);
}
