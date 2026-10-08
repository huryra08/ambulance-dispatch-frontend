import type { LucideIcon } from "lucide-react";

export function EmptyState({
	icon: Icon,
	title,
	description,
	action,
}: {
	icon: LucideIcon;
	title: string;
	description?: string;
	action?: React.ReactNode;
}) {
	return (
		<div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed py-16 text-center">
			<div className="rounded-full bg-secondary p-3">
				<Icon className="h-6 w-6 text-muted-foreground" />
			</div>
			<div>
				<p className="font-medium">{title}</p>
				{description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
			</div>
			{action}
		</div>
	);
}
