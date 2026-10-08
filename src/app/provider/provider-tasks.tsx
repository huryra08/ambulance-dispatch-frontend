"use client";

import { useState } from "react";
import { toast } from "sonner";
import { MapPin, Phone, Siren } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { useDriverAssignedRequests, useUpdateRequestStatus } from "@/hooks/use-emergency-requests";
import { useHospitals } from "@/hooks/use-hospitals";
import type { EmergencyRequest, RequestStatus } from "@/types";

/** Mirrors the backend's ALLOWED_TRANSITIONS chain — the driver can only ever move one step forward. */
const NEXT_STATUS: Partial<Record<RequestStatus, RequestStatus>> = {
	ASSIGNED: "DRIVER_EN_ROUTE",
	DRIVER_EN_ROUTE: "ARRIVED_AT_PICKUP",
	ARRIVED_AT_PICKUP: "PATIENT_ONBOARD",
	PATIENT_ONBOARD: "EN_ROUTE_TO_HOSPITAL",
	EN_ROUTE_TO_HOSPITAL: "ARRIVED_AT_HOSPITAL",
	ARRIVED_AT_HOSPITAL: "COMPLETED",
};

const NEXT_ACTION_LABEL: Partial<Record<RequestStatus, string>> = {
	ASSIGNED: "Start heading to pickup",
	DRIVER_EN_ROUTE: "Mark arrived at pickup",
	ARRIVED_AT_PICKUP: "Mark patient onboard",
	PATIENT_ONBOARD: "Select hospital & depart",
	EN_ROUTE_TO_HOSPITAL: "Mark arrived at hospital",
	ARRIVED_AT_HOSPITAL: "Mark trip completed",
};

export function ProviderTasks() {
	const { data, isLoading } = useDriverAssignedRequests();
	const updateStatus = useUpdateRequestStatus();
	const [hospitalDialogRequest, setHospitalDialogRequest] = useState<EmergencyRequest | null>(null);

	if (isLoading || !data) return null;

	const activeRequests = data.data.filter((r) => !["COMPLETED", "CANCELLED"].includes(r.status));

	const handleAdvance = async (request: EmergencyRequest) => {
		const next = NEXT_STATUS[request.status];
		if (!next) return;

		if (next === "EN_ROUTE_TO_HOSPITAL") {
			setHospitalDialogRequest(request);
			return;
		}

		try {
			await updateStatus.mutateAsync({ id: request.id, status: next });
			toast.success(`Status updated to ${next.replaceAll("_", " ")}`);
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not update status");
		}
	};

	return (
		<div className="space-y-4">
			{activeRequests.length === 0 ? (
				<EmptyState
					icon={Siren}
					title="No active trips"
					description="You have no trips assigned right now. Go available from your profile to receive new dispatches."
				/>
			) : (
				activeRequests.map((request) => (
					<Card key={request.id}>
						<CardHeader className="flex flex-row items-center justify-between space-y-0">
							<CardTitle className="text-base">{request.patientName}</CardTitle>
							<StatusBadge status={request.priority} />
						</CardHeader>
						<CardContent className="space-y-3">
							<div className="flex items-center gap-2 text-sm text-muted-foreground">
								<MapPin className="h-4 w-4 shrink-0" /> {request.pickupAddress}
							</div>
							<div className="flex items-center gap-2 text-sm text-muted-foreground">
								<Phone className="h-4 w-4 shrink-0" /> {request.patientPhone}
							</div>
							{request.notes && <p className="text-sm">{request.notes}</p>}

							<div className="flex items-center justify-between pt-2">
								<StatusBadge status={request.status} />
								{NEXT_STATUS[request.status] && (
									<Button
										size="sm"
										disabled={updateStatus.isPending}
										onClick={() => handleAdvance(request)}
									>
										{NEXT_ACTION_LABEL[request.status]}
									</Button>
								)}
							</div>
						</CardContent>
					</Card>
				))
			)}

			<HospitalFareDialog
				request={hospitalDialogRequest}
				onClose={() => setHospitalDialogRequest(null)}
			/>
		</div>
	);
}

function HospitalFareDialog({
	request,
	onClose,
}: {
	request: EmergencyRequest | null;
	onClose: () => void;
}) {
	const { data } = useHospitals({ limit: "50" });
	const updateStatus = useUpdateRequestStatus();
	const [hospitalId, setHospitalId] = useState("");
	const [fareAmount, setFareAmount] = useState("");

	const handleConfirm = async () => {
		if (!request || !hospitalId || !fareAmount) {
			toast.error("Select a hospital and enter the fare");
			return;
		}

		try {
			await updateStatus.mutateAsync({
				id: request.id,
				status: "EN_ROUTE_TO_HOSPITAL",
				hospitalId,
				fareAmount: Number(fareAmount),
			});
			toast.success("En route to hospital");
			setHospitalId("");
			setFareAmount("");
			onClose();
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not update status");
		}
	};

	return (
		<Dialog open={!!request} onOpenChange={(open) => !open && onClose()}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Select destination hospital</DialogTitle>
				</DialogHeader>
				<div className="space-y-4">
					<div className="space-y-2">
						<Label>Hospital</Label>
						<Select value={hospitalId} onValueChange={setHospitalId}>
							<SelectTrigger>
								<SelectValue placeholder="Choose a hospital" />
							</SelectTrigger>
							<SelectContent>
								{data?.data.map((hospital) => (
									<SelectItem key={hospital.id} value={hospital.id}>
										{hospital.name}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>
					<div className="space-y-2">
						<Label htmlFor="fareAmount">Fare amount (৳)</Label>
						<Input
							id="fareAmount"
							type="number"
							min={0}
							value={fareAmount}
							onChange={(e) => setFareAmount(e.target.value)}
						/>
					</div>
				</div>
				<DialogFooter>
					<Button onClick={handleConfirm} disabled={updateStatus.isPending} className="w-full">
						{updateStatus.isPending ? "Updating..." : "Confirm & depart"}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
