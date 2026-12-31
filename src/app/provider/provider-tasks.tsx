"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Building2, LocateFixed, MapPin, Phone, Siren } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
	useDriverAssignedRequests,
	useUpdateRequestDestination,
	useUpdateRequestStatus,
} from "@/hooks/use-emergency-requests";
import { useActiveHospitals } from "@/hooks/use-hospitals";
import { useConfirmCashPayment } from "@/hooks/use-payments";
import {
	type DestinationHospitalInput,
	type DestinationHospitalValues,
	destinationHospitalSchema,
} from "@/lib/validations/destination-hospital";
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
	PATIENT_ONBOARD: "Set fare & depart",
	EN_ROUTE_TO_HOSPITAL: "Mark arrived at hospital",
	ARRIVED_AT_HOSPITAL: "Mark trip completed",
};

export function ProviderTasks() {
	const { data, isLoading } = useDriverAssignedRequests();
	const updateStatus = useUpdateRequestStatus();
	const [hospitalDialogRequest, setHospitalDialogRequest] = useState<EmergencyRequest | null>(null);
	const [cashPaymentRequest, setCashPaymentRequest] = useState<EmergencyRequest | null>(null);

	if (isLoading || !data) return null;

	const activeRequests = data.data.filter(
		(r) =>
			r.status !== "CANCELLED" &&
			(r.status !== "COMPLETED" || r.payment?.status !== "PAID" || r.payment.gateway === "CASH"),
	);

	const handleAdvance = async (request: EmergencyRequest) => {
		const next = NEXT_STATUS[request.status];
		if (!next) return;

		if (next === "EN_ROUTE_TO_HOSPITAL") {
			if (!request.hospitalId) {
				toast.error("Choose a destination hospital before departing");
				return;
			}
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
					<div key={request.id} className="space-y-4">
						<Card>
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
								{request.payment?.status === "PAID" && request.payment.gateway === "CASH" && (
									<StatusBadge status="PAID" label="Paid in cash" />
								)}
							</CardContent>
						</Card>
						{["ARRIVED_AT_HOSPITAL", "COMPLETED"].includes(request.status) &&
							request.payment?.status !== "PAID" && (
								<CollectPaymentCard request={request} onCollect={() => setCashPaymentRequest(request)} />
							)}
						{(request.status === "PATIENT_ONBOARD" || request.status === "EN_ROUTE_TO_HOSPITAL") && (
							<DestinationHospitalCard request={request} />
						)}
					</div>
				))
			)}

			<HospitalFareDialog request={hospitalDialogRequest} onClose={() => setHospitalDialogRequest(null)} />
			<CashPaymentDialog request={cashPaymentRequest} onClose={() => setCashPaymentRequest(null)} />
		</div>
	);
}

function CollectPaymentCard({ request, onCollect }: { request: EmergencyRequest; onCollect: () => void }) {
	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-base">Collect payment</CardTitle>
			</CardHeader>
			<CardContent className="space-y-3">
				<p className="text-2xl font-bold">
					{request.fareAmount == null
						? "Fare unavailable"
						: `৳${Number(request.fareAmount).toLocaleString()}`}
				</p>
				<div className="grid gap-2 sm:grid-cols-2">
					<Button className="w-full" onClick={onCollect} disabled={request.fareAmount == null}>
						Cash collected
					</Button>
					<Button
						type="button"
						variant="outline"
						className="w-full"
						onClick={() => toast.info("The patient can pay online from their request details.")}
					>
						Patient will pay online
					</Button>
				</div>
			</CardContent>
		</Card>
	);
}

function CashPaymentDialog({ request, onClose }: { request: EmergencyRequest | null; onClose: () => void }) {
	const confirmCashPayment = useConfirmCashPayment();

	const handleConfirm = async () => {
		if (!request || request.fareAmount == null) {
			toast.error("Fare amount is unavailable");
			return;
		}
		try {
			await confirmCashPayment.mutateAsync({ emergencyRequestId: request.id });
			toast.success("Cash payment confirmed");
			onClose();
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not confirm cash payment");
		}
	};

	const amount = request?.fareAmount == null ? "unavailable" : Number(request.fareAmount).toLocaleString();

	return (
		<Dialog open={!!request} onOpenChange={(open) => !open && onClose()}>
			<DialogContent className="max-w-sm">
				<DialogHeader>
					<DialogTitle>Confirm cash received</DialogTitle>
					<DialogDescription>Confirm that you received ৳{amount} from the patient.</DialogDescription>
				</DialogHeader>
				<DialogFooter>
					<Button variant="outline" onClick={onClose} disabled={confirmCashPayment.isPending}>
						Cancel
					</Button>
					<Button onClick={handleConfirm} disabled={confirmCashPayment.isPending}>
						{confirmCashPayment.isPending ? "Confirming..." : "Confirm received"}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}

function DestinationHospitalCard({ request }: { request: EmergencyRequest }) {
	const { data, isLoading, error: hospitalsError } = useActiveHospitals();
	const updateDestination = useUpdateRequestDestination();
	const [selection, setSelection] = useState("");
	const {
		register,
		handleSubmit,
		reset,
		setValue,
		formState: { errors, isSubmitting },
	} = useForm<DestinationHospitalInput, unknown, DestinationHospitalValues>({
		resolver: zodResolver(destinationHospitalSchema),
	});

	const submitHospital = async (hospitalId: string) => {
		try {
			await updateDestination.mutateAsync({ id: request.id, destination: { hospitalId } });
			toast.success("Destination hospital updated");
			setSelection("");
			reset();
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not update destination hospital");
		}
	};

	const submitCustomHospital = async (values: DestinationHospitalValues) => {
		try {
			await updateDestination.mutateAsync({ id: request.id, destination: { newHospital: values } });
			toast.success("Destination hospital updated");
			setSelection("");
			reset();
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not submit hospital");
		}
	};

	const handleSelectionChange = (value: string) => {
		setSelection(value);
	};

	const useCurrentLocation = () => {
		if (!navigator.geolocation) {
			toast.error("Geolocation is not supported by your browser");
			return;
		}

		navigator.geolocation.getCurrentPosition(
			(position) => {
				setValue("lat", String(position.coords.latitude), { shouldValidate: true });
				setValue("lng", String(position.coords.longitude), { shouldValidate: true });
				toast.success("Location captured");
			},
			() => toast.error("Could not get your location — enter coordinates manually"),
		);
	};

	const isCustomHospital = selection === "not-listed";

	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-base">Choose destination hospital</CardTitle>
			</CardHeader>
			<CardContent className="space-y-4">
				{request.hospital && (
					<div className="flex items-start gap-2 rounded-md bg-secondary/40 p-3 text-sm">
						<Building2 className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
						<div>
							<p className="font-medium">{request.hospital.name}</p>
							<p className="text-muted-foreground">{request.hospital.address}</p>
						</div>
					</div>
				)}
				<div className="space-y-2">
					<Label htmlFor={`destination-${request.id}`}>Hospital</Label>
					<Select value={selection} onValueChange={handleSelectionChange}>
						<SelectTrigger id={`destination-${request.id}`} aria-label="Choose a destination hospital">
							<SelectValue placeholder="Choose a destination hospital" />
						</SelectTrigger>
						<SelectContent>
							{data?.data.map((hospital) => (
								<SelectItem key={hospital.id} value={hospital.id}>
									{hospital.name}
								</SelectItem>
							))}
							<SelectItem value="not-listed">My hospital is not listed</SelectItem>
						</SelectContent>
					</Select>
					{isLoading && <p className="text-sm text-muted-foreground">Loading hospitals...</p>}
					{hospitalsError && !isCustomHospital && (
						<p role="alert" className="text-sm text-destructive">
							{hospitalsError instanceof Error ? hospitalsError.message : "Could not load active hospitals"}
						</p>
					)}
				</div>

				{isCustomHospital ? (
					<form
						onSubmit={handleSubmit(submitCustomHospital)}
						className="space-y-4"
						aria-busy={isSubmitting || updateDestination.isPending}
					>
						<div className="space-y-2">
							<Label htmlFor={`hospital-name-${request.id}`}>Name</Label>
							<Input
								id={`hospital-name-${request.id}`}
								autoComplete="organization"
								{...register("name")}
								aria-invalid={!!errors.name}
							/>
							{errors.name && (
								<p role="alert" className="text-sm text-destructive">
									{errors.name.message}
								</p>
							)}
						</div>
						<div className="space-y-2">
							<Label htmlFor={`hospital-address-${request.id}`}>Address</Label>
							<Input
								id={`hospital-address-${request.id}`}
								autoComplete="street-address"
								{...register("address")}
								aria-invalid={!!errors.address}
							/>
							{errors.address && (
								<p role="alert" className="text-sm text-destructive">
									{errors.address.message}
								</p>
							)}
						</div>
						<div className="space-y-2">
							<Label htmlFor={`hospital-contact-${request.id}`}>Contact number</Label>
							<Input
								id={`hospital-contact-${request.id}`}
								type="tel"
								autoComplete="tel"
								{...register("contactNumber")}
								aria-invalid={!!errors.contactNumber}
							/>
							{errors.contactNumber && (
								<p role="alert" className="text-sm text-destructive">
									{errors.contactNumber.message}
								</p>
							)}
						</div>
						<div className="grid gap-4 sm:grid-cols-2">
							<div className="space-y-2">
								<Label htmlFor={`hospital-lat-${request.id}`}>Latitude</Label>
								<Input
									id={`hospital-lat-${request.id}`}
									type="number"
									step="any"
									{...register("lat")}
									aria-invalid={!!errors.lat}
								/>
								{errors.lat && (
									<p role="alert" className="text-sm text-destructive">
										{errors.lat.message}
									</p>
								)}
							</div>
							<div className="space-y-2">
								<Label htmlFor={`hospital-lng-${request.id}`}>Longitude</Label>
								<Input
									id={`hospital-lng-${request.id}`}
									type="number"
									step="any"
									{...register("lng")}
									aria-invalid={!!errors.lng}
								/>
								{errors.lng && (
									<p role="alert" className="text-sm text-destructive">
										{errors.lng.message}
									</p>
								)}
							</div>
						</div>
						<Button type="button" variant="outline" size="sm" onClick={useCurrentLocation}>
							<LocateFixed className="mr-2 h-4 w-4" />
							Use my current location
						</Button>
						<Button type="submit" className="w-full" disabled={isSubmitting || updateDestination.isPending}>
							{isSubmitting || updateDestination.isPending ? "Saving destination..." : "Submit destination"}
						</Button>
					</form>
				) : selection ? (
					<Button
						className="w-full"
						disabled={updateDestination.isPending}
						onClick={() => submitHospital(selection)}
					>
						{updateDestination.isPending ? "Saving destination..." : "Set destination hospital"}
					</Button>
				) : null}
			</CardContent>
		</Card>
	);
}

function HospitalFareDialog({ request, onClose }: { request: EmergencyRequest | null; onClose: () => void }) {
	const updateStatus = useUpdateRequestStatus();
	const [fareAmount, setFareAmount] = useState("");

	const handleConfirm = async () => {
		if (!request?.hospitalId || !fareAmount) {
			toast.error("Choose a destination hospital and enter the fare");
			return;
		}

		try {
			await updateStatus.mutateAsync({
				id: request.id,
				status: "EN_ROUTE_TO_HOSPITAL",
				hospitalId: request.hospitalId,
				fareAmount: Number(fareAmount),
			});
			toast.success("En route to hospital");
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
					<DialogTitle>Confirm departure</DialogTitle>
				</DialogHeader>
				<div className="space-y-4">
					<p className="text-sm text-muted-foreground">
						Destination: {request?.hospital?.name ?? "Selected hospital"}
					</p>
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
