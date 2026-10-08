import { Skeleton } from "@/components/ui/skeleton";

export default function PaymentsLoading() {
	return (
		<div className="space-y-6">
			<Skeleton className="h-8 w-48" />
			<div className="space-y-2">
				{["payment-skeleton-1", "payment-skeleton-2", "payment-skeleton-3", "payment-skeleton-4", "payment-skeleton-5"].map((key) => (
					<Skeleton key={key} className="h-12 w-full rounded-md" />
				))}
			</div>
		</div>
	);
}
