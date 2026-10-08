import { Skeleton } from "@/components/ui/skeleton";

export default function ManageResourcesLoading() {
	return (
		<div className="space-y-6">
			<Skeleton className="h-8 w-56" />
			<Skeleton className="h-10 w-80" />
			<div className="space-y-2">
				{["resource-1", "resource-2", "resource-3", "resource-4", "resource-5", "resource-6"].map((key) => (
					<Skeleton key={key} className="h-12 w-full rounded-md" />
				))}
			</div>
		</div>
	);
}
