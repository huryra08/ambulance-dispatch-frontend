import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<string, string> = {
	// Emergency request statuses
	REQUESTED: "bg-ambulance-red-soft text-primary",
	ASSIGNED: "bg-ambulance-teal-soft text-ambulance-teal",
	DRIVER_EN_ROUTE: "bg-ambulance-teal-soft text-ambulance-teal",
	ARRIVED_AT_PICKUP: "bg-ambulance-teal-soft text-ambulance-teal",
	PATIENT_ONBOARD: "bg-ambulance-teal-soft text-ambulance-teal",
	EN_ROUTE_TO_HOSPITAL: "bg-ambulance-teal-soft text-ambulance-teal",
	ARRIVED_AT_HOSPITAL: "bg-ambulance-teal-soft text-ambulance-teal",
	COMPLETED: "bg-ambulance-teal-soft text-ambulance-teal",
	CANCELLED: "bg-gray-100 text-gray-600",
	// Payment statuses
	PENDING: "bg-ambulance-red-soft text-primary",
	PAID: "bg-ambulance-teal-soft text-ambulance-teal",
	CASH: "bg-ambulance-teal-soft text-ambulance-teal",
	FAILED: "bg-ambulance-red-soft text-primary",
	REFUNDED: "bg-gray-100 text-gray-600",
	// Priority
	CRITICAL: "bg-ambulance-red-soft text-primary",
	HIGH: "bg-ambulance-red-soft text-primary",
	MEDIUM: "bg-ambulance-teal-soft text-ambulance-teal",
	LOW: "bg-ambulance-teal-soft text-ambulance-teal",
	// Driver / ambulance
	APPROVED: "bg-ambulance-teal-soft text-ambulance-teal",
	REJECTED: "bg-ambulance-red-soft text-primary",
	AVAILABLE: "bg-ambulance-teal-soft text-ambulance-teal",
	ON_TRIP: "bg-ambulance-teal-soft text-ambulance-teal",
	OFFLINE: "bg-gray-100 text-gray-600",
	MAINTENANCE: "bg-ambulance-red-soft text-primary",
	OUT_OF_SERVICE: "bg-ambulance-red-soft text-primary",
	ACTIVE: "bg-ambulance-teal-soft text-ambulance-teal",
	BLOCKED: "bg-ambulance-red-soft text-primary",
};

export function StatusBadge({
	status,
	label,
	className,
}: {
	status: string;
	label?: string;
	className?: string;
}) {
	return (
		<Badge
			variant="outline"
			className={cn("border-transparent font-medium", STATUS_STYLES[status] || "bg-secondary", className)}
		>
			{label ?? status.replaceAll("_", " ")}
		</Badge>
	);
}
