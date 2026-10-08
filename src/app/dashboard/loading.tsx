import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLoading() {
	return (
		<div className="space-y-6">
			<Skeleton className="h-8 w-56" />
			<div className="space-y-2">
				{["skeleton-1", "skeleton-2", "skeleton-3", "skeleton-4", "skeleton-5"].map((key) => (
					<Skeleton key={key} className="h-12 w-full rounded-md" />
				))}
			</div>
		</div>
	);
}
