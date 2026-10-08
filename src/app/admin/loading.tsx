import { Skeleton } from "@/components/ui/skeleton";

export default function AdminOverviewLoading() {
	return (
		<div className="space-y-6">
			<Skeleton className="h-8 w-48" />
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{["dispatches", "drivers", "vehicles", "alerts"].map((key) => (
					<Skeleton key={key} className="h-24 rounded-lg" />
				))}
			</div>
			<div className="grid gap-4 lg:grid-cols-2">
				<Skeleton className="h-80 rounded-lg" />
				<Skeleton className="h-80 rounded-lg" />
			</div>
		</div>
	);
}
