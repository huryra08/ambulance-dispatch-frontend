import { Skeleton } from "@/components/ui/skeleton";

export default function NewRequestLoading() {
	return (
		<div className="space-y-6">
			<Skeleton className="h-8 w-56" />
			<Skeleton className="h-96 rounded-lg" />
		</div>
	);
}
