"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { AlertTriangle, Check, MapPin, User as UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { useCreateEmergencyRequest } from "@/hooks/use-emergency-requests";
import { type CreateRequestValues, createRequestSchema } from "@/lib/validations/emergency-request";

const STEP_FIELDS: Record<number, (keyof CreateRequestValues)[]> = {
	1: ["patientName", "patientPhone", "patientAge", "patientGender"],
	2: ["pickupAddress", "pickupLat", "pickupLng"],
	3: ["priority", "notes"],
};

const STEPS = [
	{ id: 1, title: "Patient Info", icon: UserIcon },
	{ id: 2, title: "Pickup Location", icon: MapPin },
	{ id: 3, title: "Priority & Review", icon: AlertTriangle },
];

const PRIORITIES = [
	{ value: "CRITICAL", label: "Critical — life-threatening" },
	{ value: "HIGH", label: "High — urgent" },
	{ value: "MEDIUM", label: "Medium — stable but needs care" },
	{ value: "LOW", label: "Low — routine transport" },
];

export function NewRequestWizard() {
	const router = useRouter();
	const [step, setStep] = useState(1);

	const createRequest = useCreateEmergencyRequest();

	const {
		register,
		handleSubmit,
		trigger,
		setValue,
		watch,
		formState: { errors, isSubmitting },
	} = useForm<CreateRequestValues>({ resolver: zodResolver(createRequestSchema) as any });

	const values = watch();

	const goNext = async () => {
		const valid = await trigger(STEP_FIELDS[step]);
		if (valid) setStep((s) => Math.min(s + 1, STEPS.length));
	};
	const goBack = () => setStep((s) => Math.max(s - 1, 1));

	const useCurrentLocation = () => {
		if (!navigator.geolocation) {
			toast.error("Geolocation is not supported by your browser");
			return;
		}
		navigator.geolocation.getCurrentPosition(
			(position) => {
				setValue("pickupLat", position.coords.latitude);
				setValue("pickupLng", position.coords.longitude);
				toast.success("Location captured");
			},
			() => toast.error("Could not get your location — enter it manually"),
		);
	};

	const onSubmit = async (data: CreateRequestValues) => {
		try {
			const result = await createRequest.mutateAsync(data);
			toast.success("Ambulance requested! Dispatch has been notified.");
			router.push(`/dashboard/requests/${result.data.id}`);
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not submit request");
		}
	};

	return (
		<Card>
			<CardContent className="p-6">
				<div className="mb-8 flex items-center justify-between">
					{STEPS.map((s, i) => (
						<div key={s.id} className="flex flex-1 items-center">
							<div className="flex flex-col items-center gap-1">
								<div
									className={cn(
										"flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-medium",
										step > s.id
											? "border-primary bg-primary text-primary-foreground"
											: step === s.id
												? "border-primary text-primary"
												: "border-muted-foreground/30 text-muted-foreground",
									)}
								>
									{step > s.id ? <Check className="h-4 w-4" /> : <s.icon className="h-4 w-4" />}
								</div>
								<span className="text-xs font-medium text-muted-foreground">{s.title}</span>
							</div>
							{i < STEPS.length - 1 && (
								<div className={cn("mx-2 h-0.5 flex-1", step > s.id ? "bg-primary" : "bg-muted-foreground/20")} />
							)}
						</div>
					))}
				</div>

				<form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
					{step === 1 && (
						<div className="space-y-4">
							<div className="space-y-2">
								<Label htmlFor="patientName">Patient name</Label>
								<Input id="patientName" {...register("patientName")} />
								{errors.patientName && <p className="text-sm text-destructive">{errors.patientName.message}</p>}
							</div>
							<div className="space-y-2">
								<Label htmlFor="patientPhone">Patient / contact phone</Label>
								<Input id="patientPhone" {...register("patientPhone")} />
								{errors.patientPhone && <p className="text-sm text-destructive">{errors.patientPhone.message}</p>}
							</div>
							<div className="grid grid-cols-2 gap-4">
								<div className="space-y-2">
									<Label htmlFor="patientAge">Age (optional)</Label>
									<Input id="patientAge" type="number" {...register("patientAge")} />
								</div>
								<div className="space-y-2">
									<Label>Gender (optional)</Label>
									<Select onValueChange={(v) => setValue("patientGender", v as CreateRequestValues["patientGender"])}>
										<SelectTrigger>
											<SelectValue placeholder="Select" />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value="MALE">Male</SelectItem>
											<SelectItem value="FEMALE">Female</SelectItem>
											<SelectItem value="OTHER">Other</SelectItem>
										</SelectContent>
									</Select>
								</div>
							</div>
						</div>
					)}

					{step === 2 && (
						<div className="space-y-4">
							<div className="space-y-2">
								<Label htmlFor="pickupAddress">Pickup address</Label>
								<Textarea id="pickupAddress" rows={2} {...register("pickupAddress")} />
								{errors.pickupAddress && (
									<p className="text-sm text-destructive">{errors.pickupAddress.message}</p>
								)}
							</div>
							<Button type="button" variant="outline" size="sm" onClick={useCurrentLocation} className="gap-2">
								<MapPin className="h-3.5 w-3.5" /> Use my current location
							</Button>
							<div className="grid grid-cols-2 gap-4">
								<div className="space-y-2">
									<Label htmlFor="pickupLat">Latitude</Label>
									<Input id="pickupLat" type="number" step="any" {...register("pickupLat")} />
									{errors.pickupLat && <p className="text-sm text-destructive">{errors.pickupLat.message}</p>}
								</div>
								<div className="space-y-2">
									<Label htmlFor="pickupLng">Longitude</Label>
									<Input id="pickupLng" type="number" step="any" {...register("pickupLng")} />
									{errors.pickupLng && <p className="text-sm text-destructive">{errors.pickupLng.message}</p>}
								</div>
							</div>
						</div>
					)}

					{step === 3 && (
						<div className="space-y-4">
							<div className="space-y-2">
								<Label>Priority</Label>
								<Select onValueChange={(v) => setValue("priority", v as CreateRequestValues["priority"])}>
									<SelectTrigger>
										<SelectValue placeholder="Select priority" />
									</SelectTrigger>
									<SelectContent>
										{PRIORITIES.map((p) => (
											<SelectItem key={p.value} value={p.value}>
												{p.label}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
								{errors.priority && <p className="text-sm text-destructive">{errors.priority.message}</p>}
							</div>
							<div className="space-y-2">
								<Label htmlFor="notes">Notes for the dispatcher (optional)</Label>
								<Textarea id="notes" rows={3} {...register("notes")} />
							</div>

							<div className="rounded-lg border bg-secondary/40 p-4 text-sm">
								<p className="font-medium">Review</p>
								<dl className="mt-2 grid grid-cols-2 gap-y-1 text-muted-foreground">
									<dt>Patient</dt>
									<dd className="text-foreground">{values.patientName}</dd>
									<dt>Phone</dt>
									<dd className="text-foreground">{values.patientPhone}</dd>
									<dt>Pickup</dt>
									<dd className="text-foreground">{values.pickupAddress}</dd>
								</dl>
							</div>
						</div>
					)}

					<div className="flex justify-between pt-2">
						<Button type="button" variant="outline" onClick={goBack} disabled={step === 1}>
							Back
						</Button>
						{step < STEPS.length ? (
							<Button type="button" onClick={goNext}>
								Next
							</Button>
						) : (
							<Button type="submit" disabled={isSubmitting}>
								{isSubmitting ? "Submitting..." : "Submit Request"}
							</Button>
						)}
					</div>
				</form>
			</CardContent>
		</Card>
	);
}
