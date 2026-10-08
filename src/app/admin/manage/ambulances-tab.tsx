"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DataTable } from "@/components/shared/data-table";
import { StatusBadge } from "@/components/shared/status-badge";
import { useAmbulances, useCreateAmbulance } from "@/hooks/use-ambulances";
import { useDrivers } from "@/hooks/use-drivers";
import { useHospitals } from "@/hooks/use-hospitals";
import { type CreateAmbulanceValues, createAmbulanceSchema } from "@/lib/validations/admin";

const AMBULANCE_TYPES = ["BASIC", "ADVANCED_LIFE_SUPPORT", "ICU", "NEONATAL"] as const;

export function AmbulancesTab() {
	const searchParams = useSearchParams();
	const status = searchParams.get("status") ?? undefined;

	const { data, isLoading } = useAmbulances(status ? { status } : {});
	const { data: driversData } = useDrivers({ verificationStatus: "APPROVED", limit: "50" });
	const { data: hospitalsData } = useHospitals({ limit: "50" });
	const [open, setOpen] = useState(false);

	const createAmbulance = useCreateAmbulance();
	const {
		register,
		handleSubmit,
		reset,
		setValue,
		formState: { errors, isSubmitting },
	} = useForm<CreateAmbulanceValues>({ resolver: zodResolver(createAmbulanceSchema) as any });

	const onSubmit = async (values: CreateAmbulanceValues) => {
		try {
			await createAmbulance.mutateAsync(values);
			toast.success("Ambulance created");
			reset();
			setOpen(false);
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not create ambulance");
		}
	};

	return (
		<div className="space-y-4">
			<div className="flex justify-end">
				<Dialog open={open} onOpenChange={setOpen}>
					<DialogTrigger asChild>
						<Button className="gap-2">
							<Plus className="h-4 w-4" /> Add Ambulance
						</Button>
					</DialogTrigger>
					<DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-xl">
						<DialogHeader>
							<DialogTitle className="text-left text-xl">Add an ambulance</DialogTitle>
							<DialogDescription className="text-left">
								Register an ambulance and optionally assign an approved driver and home hospital.
							</DialogDescription>
						</DialogHeader>
						<form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
							<div className="space-y-2">
								<Label htmlFor="plateNumber">Plate number</Label>
								<Input id="plateNumber" placeholder="e.g. DHA-1234" {...register("plateNumber")} />
								{errors.plateNumber && (
									<p className="text-sm text-destructive">{errors.plateNumber.message}</p>
								)}
							</div>
							<div className="grid gap-4 sm:grid-cols-2">
								<div className="space-y-2">
									<Label htmlFor="ambulanceType">Type</Label>
									<Select onValueChange={(v) => setValue("type", v as CreateAmbulanceValues["type"])}>
										<SelectTrigger id="ambulanceType">
											<SelectValue placeholder="Select a type" />
										</SelectTrigger>
										<SelectContent>
											{AMBULANCE_TYPES.map((t) => (
												<SelectItem key={t} value={t}>
													{t.replaceAll("_", " ")}
												</SelectItem>
											))}
										</SelectContent>
									</Select>
									{errors.type && <p className="text-sm text-destructive">{errors.type.message}</p>}
								</div>
								<div className="space-y-2">
									<Label htmlFor="driverId">Driver (approved)</Label>
									<Select onValueChange={(v) => setValue("driverId", v)}>
										<SelectTrigger id="driverId">
											<SelectValue placeholder="Select a driver (optional)" />
										</SelectTrigger>
										<SelectContent>
											{driversData?.data.map((d) => (
												<SelectItem key={d.id} value={d.id}>
													{d.user?.name} — {d.licenseNumber}
												</SelectItem>
											))}
										</SelectContent>
									</Select>
								</div>
							</div>
							<div className="space-y-2">
								<Label htmlFor="homeHospitalId">Home hospital</Label>
								<Select onValueChange={(v) => setValue("homeHospitalId", v)}>
									<SelectTrigger id="homeHospitalId">
										<SelectValue placeholder="Select a hospital (optional)" />
									</SelectTrigger>
									<SelectContent>
										{hospitalsData?.data.map((h) => (
											<SelectItem key={h.id} value={h.id}>
												{h.name}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>
							<Button type="submit" disabled={isSubmitting} className="h-11 w-full">
								{isSubmitting ? "Creating..." : "Create ambulance"}
							</Button>
						</form>
					</DialogContent>
				</Dialog>
			</div>

			{!isLoading && data && (
				<DataTable
					data={data.data}
					emptyTitle="No ambulances yet"
					emptyDescription="Add your first ambulance once a driver is verified."
					columns={[
						{ header: "Plate", cell: (a) => a.plateNumber },
						{ header: "Type", cell: (a) => a.type.replaceAll("_", " ") },
						{ header: "Status", cell: (a) => <StatusBadge status={a.status} /> },
						{ header: "Driver", cell: (a) => a.driver?.user?.name ?? "Unassigned" },
						{ header: "Home Hospital", cell: (a) => a.homeHospital?.name ?? "—" },
					]}
				/>
			)}
		</div>
	);
}
