import { Skeleton } from "@/components/ui/skeleton";

export default function ReportsLoading() {
	return (
		<div className="space-y-6">
			<Skeleton className="h-8 w-56" />
			<div className="space-y-2">
				{[
					"report-skeleton-1",
					"report-skeleton-2",
					"report-skeleton-3",
					"report-skeleton-4",
					"report-skeleton-5",
					"report-skeleton-6",
					"report-skeleton-7",
					"report-skeleton-8",
				].map((key) => (
					<Skeleton key={key} className="h-10 w-full rounded-md" />
				))}
			</div>
		</div>
	);
}
