import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<string, string> = {
	// Emergency request statuses
	REQUESTED: "bg-amber-100 text-amber-700",
	ASSIGNED: "bg-blue-100 text-blue-700",
	DRIVER_EN_ROUTE: "bg-blue-100 text-blue-700",
	ARRIVED_AT_PICKUP: "bg-indigo-100 text-indigo-700",
	PATIENT_ONBOARD: "bg-indigo-100 text-indigo-700",
	EN_ROUTE_TO_HOSPITAL: "bg-purple-100 text-purple-700",
	ARRIVED_AT_HOSPITAL: "bg-purple-100 text-purple-700",
	COMPLETED: "bg-emerald-100 text-emerald-700",
	CANCELLED: "bg-gray-100 text-gray-600",
	// Payment statuses
	PENDING: "bg-amber-100 text-amber-700",
	PAID: "bg-emerald-100 text-emerald-700",
	FAILED: "bg-red-100 text-red-700",
	REFUNDED: "bg-gray-100 text-gray-600",
	// Priority
	CRITICAL: "bg-red-100 text-red-700",
	HIGH: "bg-orange-100 text-orange-700",
	MEDIUM: "bg-amber-100 text-amber-700",
	LOW: "bg-slate-100 text-slate-600",
	// Driver / ambulance
	APPROVED: "bg-emerald-100 text-emerald-700",
	REJECTED: "bg-red-100 text-red-700",
	AVAILABLE: "bg-emerald-100 text-emerald-700",
	ON_TRIP: "bg-blue-100 text-blue-700",
	OFFLINE: "bg-gray-100 text-gray-600",
	MAINTENANCE: "bg-amber-100 text-amber-700",
	OUT_OF_SERVICE: "bg-red-100 text-red-700",
	ACTIVE: "bg-emerald-100 text-emerald-700",
	BLOCKED: "bg-red-100 text-red-700",
};

export function StatusBadge({ status, className }: { status: string; className?: string }) {
	return (
		<Badge variant="outline" className={cn("border-transparent font-medium", STATUS_STYLES[status] || "bg-secondary", className)}>
			{status.replaceAll("_", " ")}
		</Badge>
	);
}
