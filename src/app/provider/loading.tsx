import { Skeleton } from "@/components/ui/skeleton";

export default function ProviderTasksLoading() {
	return (
		<div className="space-y-6">
			<Skeleton className="h-8 w-40" />
			<div className="space-y-4">
				{["task-a", "task-b", "task-c"].map((task) => (
					<Skeleton key={task} className="h-40 rounded-lg" />
				))}
			</div>
		</div>
	);
}
