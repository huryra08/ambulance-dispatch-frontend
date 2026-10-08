import { Skeleton } from "@/components/ui/skeleton";

export default function RequestDetailLoading() {
	return (
		<div className="space-y-6">
			<Skeleton className="h-8 w-64" />
			<Skeleton className="h-16 rounded-lg" />
			<div className="grid gap-6 lg:grid-cols-3">
				<Skeleton className="h-64 rounded-lg lg:col-span-2" />
				<Skeleton className="h-64 rounded-lg" />
			</div>
		</div>
	);
}
