"use client";

import { Ambulance, Building2, MapPin, Phone, User as UserIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCancelRequest, useEmergencyRequest } from "@/hooks/use-emergency-requests";
import { useInitiatePayment } from "@/hooks/use-payments";

const STATUS_TIMELINE = [
	"REQUESTED",
	"ASSIGNED",
	"DRIVER_EN_ROUTE",
	"ARRIVED_AT_PICKUP",
	"PATIENT_ONBOARD",
	"EN_ROUTE_TO_HOSPITAL",
	"ARRIVED_AT_HOSPITAL",
	"COMPLETED",
];

export function RequestDetail({ requestId }: { requestId: string }) {
	const { data, isLoading } = useEmergencyRequest(requestId);
	const cancelRequest = useCancelRequest();
	const initiatePayment = useInitiatePayment();
	const [cancelReason, setCancelReason] = useState("");
	const [showCancelForm, setShowCancelForm] = useState(false);

	if (isLoading || !data) return null;
	const request = data.data;

	const currentStepIndex = STATUS_TIMELINE.indexOf(request.status);
	const isCancellable = request.status !== "COMPLETED" && request.status !== "CANCELLED";
	const needsPayment = request.status === "COMPLETED" && request.payment?.status !== "PAID";

	const handleCancel = async () => {
		if (cancelReason.trim().length < 3) {
			toast.error("Please provide a reason (at least 3 characters)");
			return;
		}
		try {
			await cancelRequest.mutateAsync({ id: requestId, cancelReason });
			toast.success("Request cancelled");
			setShowCancelForm(false);
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not cancel request");
		}
	};

	const handlePay = async (gateway: "BKASH" | "SSLCOMMERZ") => {
		try {
			const result = await initiatePayment.mutateAsync({ emergencyRequestId: requestId, gateway });
			const redirectUrl = result.data.bkashURL || result.data.GatewayPageURL;
			if (redirectUrl) window.location.href = redirectUrl;
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not initiate payment");
		}
	};

	return (
		<div>
			<PageHeader
				title={`Request #${request.id.slice(0, 8)}`}
				description={`Created ${new Date(request.createdAt).toLocaleString()}`}
				action={<StatusBadge status={request.status} className="text-sm" />}
			/>

			{request.status !== "CANCELLED" && (
				<Card className="mb-6">
					<CardContent className="overflow-x-auto p-6">
						<div className="flex min-w-max items-center">
							{STATUS_TIMELINE.map((status, i) => (
								<div key={status} className="flex items-center">
									<div className="flex flex-col items-center gap-1">
										<div
											className={`h-3 w-3 rounded-full ${i <= currentStepIndex ? "bg-primary" : "bg-muted-foreground/20"}`}
										/>
										<span className="whitespace-nowrap text-[10px] text-muted-foreground">
											{status.replaceAll("_", " ")}
										</span>
									</div>
									{i < STATUS_TIMELINE.length - 1 && (
										<div
											className={`mx-1 h-0.5 w-10 ${i < currentStepIndex ? "bg-primary" : "bg-muted-foreground/20"}`}
										/>
									)}
								</div>
							))}
						</div>
					</CardContent>
				</Card>
			)}

			<div className="grid gap-6 lg:grid-cols-3">
				<Card className="lg:col-span-2">
					<CardHeader>
						<CardTitle className="text-base">Trip details</CardTitle>
					</CardHeader>
					<CardContent className="space-y-3 text-sm">
						<div className="flex items-start gap-3">
							<UserIcon className="mt-0.5 h-4 w-4 text-muted-foreground" />
							<div>
								<p className="font-medium">{request.patientName}</p>
								<p className="text-muted-foreground">{request.patientPhone}</p>
							</div>
						</div>
						<div className="flex items-start gap-3">
							<MapPin className="mt-0.5 h-4 w-4 text-muted-foreground" />
							<p>{request.pickupAddress}</p>
						</div>
						{request.ambulance && (
							<div className="flex items-start gap-3">
								<Ambulance className="mt-0.5 h-4 w-4 text-muted-foreground" />
								<p>
									{request.ambulance.plateNumber} ({request.ambulance.type.replaceAll("_", " ")})
									{request.driver?.user?.name && ` — driven by ${request.driver.user.name}`}
								</p>
							</div>
						)}
						{request.driver?.user?.phone && (
							<div className="flex items-start gap-3">
								<Phone className="mt-0.5 h-4 w-4 text-muted-foreground" />
								<p>{request.driver.user.phone}</p>
							</div>
						)}
						{request.hospital && (
							<div className="flex items-start gap-3">
								<Building2 className="mt-0.5 h-4 w-4 text-muted-foreground" />
								<div>
									<p className="font-medium">{request.hospital.name}</p>
									<p className="text-muted-foreground">{request.hospital.address}</p>
								</div>
							</div>
						)}
						{request.notes && (
							<div className="rounded-md bg-secondary/40 p-3 text-muted-foreground">{request.notes}</div>
						)}
						{request.cancelReason && (
							<div className="rounded-md bg-destructive/10 p-3 text-destructive">
								Cancelled: {request.cancelReason}
							</div>
						)}
					</CardContent>
				</Card>

				<div className="space-y-6">
					{request.fareAmount != null && (
						<Card>
							<CardHeader>
								<CardTitle className="text-base">Fare</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-2xl font-bold">৳{Number(request.fareAmount).toLocaleString()}</p>
								{request.distanceKm != null && (
									<p className="text-sm text-muted-foreground">{request.distanceKm} km</p>
								)}
								{request.payment && (
									<StatusBadge
										status={request.payment.status}
										label={
											request.payment.status === "PAID" && request.payment.gateway === "CASH"
												? "Paid in cash"
												: undefined
										}
										className="mt-2"
									/>
								)}
							</CardContent>
						</Card>
					)}

					{needsPayment && (
						<Card>
							<CardHeader>
								<CardTitle className="text-base">Pay now</CardTitle>
							</CardHeader>
							<CardContent className="space-y-2">
								<Button
									className="w-full bg-rose-700 text-white shadow-sm hover:bg-rose-800"
									disabled={initiatePayment.isPending}
									onClick={() => handlePay("BKASH")}
								>
									Pay with bKash
								</Button>
								<Button
									variant="outline"
									className="w-full border-sky-200 bg-sky-50 text-sky-900 hover:bg-sky-100 hover:text-sky-950"
									disabled={initiatePayment.isPending}
									onClick={() => handlePay("SSLCOMMERZ")}
								>
									Pay with SSLCommerz
								</Button>
							</CardContent>
						</Card>
					)}

					{isCancellable && (
						<Card>
							<CardHeader>
								<CardTitle className="text-base">Cancel request</CardTitle>
							</CardHeader>
							<CardContent className="space-y-3">
								{showCancelForm ? (
									<>
										<Label htmlFor="cancelReason">Reason</Label>
										<Input
											id="cancelReason"
											value={cancelReason}
											onChange={(e) => setCancelReason(e.target.value)}
											placeholder="e.g. Patient recovered, no longer needed"
										/>
										<Button
											variant="destructive"
											className="w-full"
											disabled={cancelRequest.isPending}
											onClick={handleCancel}
										>
											Confirm cancellation
										</Button>
									</>
								) : (
									<Button variant="outline" className="w-full" onClick={() => setShowCancelForm(true)}>
										Cancel this request
									</Button>
								)}
							</CardContent>
						</Card>
					)}
				</div>
			</div>
		</div>
	);
}
