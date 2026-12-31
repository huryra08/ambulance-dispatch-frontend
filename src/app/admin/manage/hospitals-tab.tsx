"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Plus } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { DataTable } from "@/components/shared/data-table";
import { PaginationControls } from "@/components/shared/pagination-controls";
import { SearchInput } from "@/components/shared/search-input";
import { Badge } from "@/components/ui/badge";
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
import { useApproveHospital, useCreateHospital, useHospitals } from "@/hooks/use-hospitals";
import {
	type CreateHospitalInput,
	type CreateHospitalValues,
	createHospitalSchema,
} from "@/lib/validations/admin";

export function HospitalsTab() {
	const searchParams = useSearchParams();
	const page = searchParams.get("page") ?? "1";
	const searchTerm = searchParams.get("searchTerm") ?? "";

	const { data, isLoading } = useHospitals({ page, limit: "10", searchTerm });
	const [open, setOpen] = useState(false);

	const createHospital = useCreateHospital();
	const approveHospital = useApproveHospital();
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors, isSubmitting },
	} = useForm<CreateHospitalInput, unknown, CreateHospitalValues>({
		resolver: zodResolver(createHospitalSchema),
	});

	const onSubmit = async (values: CreateHospitalValues) => {
		try {
			await createHospital.mutateAsync(values);
			toast.success("Hospital created");
			reset();
			setOpen(false);
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not create hospital");
		}
	};

	const handleApprove = async (hospitalId: string) => {
		try {
			await approveHospital.mutateAsync(hospitalId);
			toast.success("Hospital approved");
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not approve hospital");
		}
	};

	return (
		<div className="space-y-4">
			<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
				<SearchInput placeholder="Search hospitals..." />
				<Dialog open={open} onOpenChange={setOpen}>
					<DialogTrigger asChild>
						<Button className="gap-2">
							<Plus className="h-4 w-4" /> Add Hospital
						</Button>
					</DialogTrigger>
					<DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-xl">
						<DialogHeader>
							<DialogTitle className="text-left text-xl">Add a hospital</DialogTitle>
							<DialogDescription className="text-left">
								Add a hospital to the dispatch network and provide its location and contact details.
							</DialogDescription>
						</DialogHeader>
						<form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
							<div className="space-y-2">
								<Label htmlFor="name">Name</Label>
								<Input id="name" placeholder="e.g. City General Hospital" {...register("name")} />
								{errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
							</div>
							<div className="space-y-2">
								<Label htmlFor="address">Address</Label>
								<Input id="address" placeholder="Street address, city" {...register("address")} />
								{errors.address && <p className="text-sm text-destructive">{errors.address.message}</p>}
							</div>
							<div className="grid gap-4 sm:grid-cols-2">
								<div className="space-y-2">
									<Label htmlFor="lat">Latitude</Label>
									<Input id="lat" type="number" step="any" placeholder="e.g. 23.8103" {...register("lat")} />
									{errors.lat && <p className="text-sm text-destructive">{errors.lat.message}</p>}
								</div>
								<div className="space-y-2">
									<Label htmlFor="lng">Longitude</Label>
									<Input id="lng" type="number" step="any" placeholder="e.g. 90.4125" {...register("lng")} />
									{errors.lng && <p className="text-sm text-destructive">{errors.lng.message}</p>}
								</div>
							</div>
							<div className="space-y-2">
								<Label htmlFor="contactNumber">Contact number</Label>
								<Input
									id="contactNumber"
									type="tel"
									placeholder="Hospital phone number"
									{...register("contactNumber")}
								/>
								{errors.contactNumber && (
									<p className="text-sm text-destructive">{errors.contactNumber.message}</p>
								)}
							</div>
							<div className="space-y-2">
								<Label htmlFor="bedCapacity">Bed capacity</Label>
								<Input
									id="bedCapacity"
									type="number"
									min="0"
									placeholder="Number of beds"
									{...register("bedCapacity")}
								/>
								{errors.bedCapacity && (
									<p className="text-sm text-destructive">{errors.bedCapacity.message}</p>
								)}
							</div>
							<Button type="submit" disabled={isSubmitting} className="h-11 w-full">
								{isSubmitting ? "Creating..." : "Create hospital"}
							</Button>
						</form>
					</DialogContent>
				</Dialog>
			</div>

			{!isLoading && data && (
				<>
					<DataTable
						data={data.data}
						emptyTitle="No hospitals yet"
						emptyDescription="Add your first partner hospital to get started."
						columns={[
							{ header: "Name", cell: (h) => h.name },
							{ header: "Address", cell: (h) => h.address },
							{ header: "Contact", cell: (h) => h.contactNumber },
							{ header: "Beds", cell: (h) => h.bedCapacity },
							{
								header: "Status",
								cell: (h) =>
									h.isActive ? (
										<Badge variant="success">Active</Badge>
									) : (
										<div className="flex flex-wrap items-center gap-2">
											<Badge variant="warning">Pending</Badge>
											<Button
												size="sm"
												variant="outline"
												disabled={approveHospital.isPending}
												aria-label={`Approve ${h.name}`}
												onClick={() => handleApprove(h.id)}
											>
												{approveHospital.isPending ? "Approving..." : "Approve"}
											</Button>
										</div>
									),
							},
						]}
					/>
					{data.meta && <PaginationControls page={data.meta.page} totalPages={data.meta.totalPages} />}
				</>
			)}
		</div>
	);
}
