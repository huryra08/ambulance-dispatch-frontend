import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function StatCard({
	title,
	value,
	icon: Icon,
	trend,
	className,
}: {
	title: string;
	value: string | number;
	icon: LucideIcon;
	trend?: string;
	className?: string;
}) {
	return (
		<Card className={cn(className)}>
			<CardContent className="flex items-center justify-between p-6">
				<div>
					<p className="text-sm font-medium text-muted-foreground">{title}</p>
					<p className="mt-1 text-2xl font-bold">{value}</p>
					{trend && <p className="mt-1 text-xs text-muted-foreground">{trend}</p>}
				</div>
				<div className="rounded-full bg-primary/10 p-3">
					<Icon className="h-5 w-5 text-primary" />
				</div>
			</CardContent>
		</Card>
	);
}
