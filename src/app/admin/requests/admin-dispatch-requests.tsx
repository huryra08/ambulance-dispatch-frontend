"use client";

import { useState } from "react";
import { toast } from "sonner";
import { MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAmbulances } from "@/hooks/use-ambulances";
import { useAssignAmbulance, useEmergencyRequests } from "@/hooks/use-emergency-requests";
import type { EmergencyRequest } from "@/types";

export function AdminDispatchRequests() {
	const { data: requestsData, isLoading: isLoadingRequests, isError: requestsError } = useEmergencyRequests({ limit: "100" });
	const { data: ambulancesData, isLoading: isLoadingAmbulances, isError: ambulancesError } = useAmbulances({
		status: "AVAILABLE",
		limit: "100",
	});
	const assignAmbulance = useAssignAmbulance();
	const [selectedAmbulances, setSelectedAmbulances] = useState<Record<string, string>>({});

	const assign = async (request: EmergencyRequest) => {
		const ambulanceId = selectedAmbulances[request.id];
		if (!ambulanceId) {
			toast.error("Select an available ambulance first");
			return;
		}

		try {
			await assignAmbulance.mutateAsync({ id: request.id, ambulanceId });
			toast.success(`Ambulance assigned to ${request.patientName}`);
			setSelectedAmbulances((current) => {
				const next = { ...current };
				delete next[request.id];
				return next;
			});
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not assign ambulance");
		}
	};

	const requests = requestsData?.data ?? [];
	const availableAmbulances = ambulancesData?.data ?? [];
	const isLoading = isLoadingRequests || isLoadingAmbulances;

	return (
		<div>
			<PageHeader
				title="Dispatch Requests"
				description="Assign an available ambulance to an incoming emergency request."
			/>

			<div className="space-y-4">
				{requestsError && (
					<p className="text-sm text-destructive" role="alert">
						Could not load emergency requests. Refresh the page and try again.
					</p>
				)}
				{ambulancesError && (
					<p className="text-sm text-destructive" role="alert">
						Could not load available ambulances. Refresh the page and try again.
					</p>
				)}

				{isLoading ? (
					<output className="block py-8 text-center text-sm text-muted-foreground" aria-live="polite">
						Loading dispatch requests...
					</output>
				) : !requestsError && requests.length === 0 ? (
					<div className="rounded-lg border p-8 text-center">
						<p className="font-medium">No emergency requests found</p>
						<p className="mt-1 text-sm text-muted-foreground">New requests will appear here for dispatch.</p>
					</div>
				) : requests.length > 0 ? (
					<div className="rounded-lg border">
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead>Patient</TableHead>
									<TableHead>Pickup</TableHead>
									<TableHead>Priority</TableHead>
									<TableHead>Status</TableHead>
									<TableHead>Ambulance</TableHead>
									<TableHead className="min-w-64">Assign Ambulance</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{requests.map((request) => {
									const canAssign = request.status === "REQUESTED";
									const selectedAmbulance = selectedAmbulances[request.id] ?? "__select__";

									return (
										<TableRow key={request.id}>
											<TableCell>
												<div className="font-medium">{request.patientName}</div>
												<div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
													<Phone className="h-3 w-3" />
													{request.patientPhone}
												</div>
											</TableCell>
											<TableCell className="min-w-56">
												<div className="flex items-start gap-1">
													<MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
													<span>{request.pickupAddress}</span>
												</div>
											</TableCell>
											<TableCell>
												<StatusBadge status={request.priority} />
											</TableCell>
											<TableCell>
												<StatusBadge status={request.status} />
											</TableCell>
											<TableCell>{request.ambulance?.plateNumber ?? "—"}</TableCell>
											<TableCell>
												{canAssign ? (
													<div className="flex min-w-64 items-center gap-2">
														<Select
															value={selectedAmbulance}
															onValueChange={(ambulanceId) =>
																setSelectedAmbulances((current) => ({
																	...current,
																	[request.id]: ambulanceId,
																}))
															}
															disabled={
																ambulancesError ||
																availableAmbulances.length === 0 ||
																assignAmbulance.isPending
															}
														>
															<SelectTrigger aria-label={`Select ambulance for ${request.patientName}`}>
																<SelectValue
																	placeholder={
																		ambulancesError
																			? "Could not load ambulances"
																			: availableAmbulances.length === 0
																				? "No available ambulances"
																				: "Select ambulance"
																		}
																/>
															</SelectTrigger>
															<SelectContent>
																{availableAmbulances.map((ambulance) => (
																	<SelectItem key={ambulance.id} value={ambulance.id}>
																		{ambulance.plateNumber} — {ambulance.type.replaceAll("_", " ")}
																	</SelectItem>
																))}
															</SelectContent>
														</Select>
														<Button
															size="sm"
															disabled={!selectedAmbulances[request.id] || assignAmbulance.isPending}
															onClick={() => void assign(request)}
														>
															{assignAmbulance.isPending ? "Assigning..." : "Assign"}
														</Button>
													</div>
												) : (
													<span className="text-sm text-muted-foreground">—</span>
												)}
											</TableCell>
										</TableRow>
									);
									})}
								</TableBody>
							</Table>
						</div>
					) : null}
			</div>
		</div>
	);
}
