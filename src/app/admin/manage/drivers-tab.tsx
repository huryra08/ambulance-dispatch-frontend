"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Pencil, Plus, Trash2, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { DataTable } from "@/components/shared/data-table";
import { ProfileAvatar } from "@/components/shared/profile-avatar";
import { StatusBadge } from "@/components/shared/status-badge";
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
import {
	useCreateDriver,
	useDeleteDriver,
	useDrivers,
	useUpdateDriver,
	useVerifyDriver,
} from "@/hooks/use-drivers";
import {
	type CreateDriverInput,
	type CreateDriverValues,
	createDriverSchema,
	type UpdateDriverInput,
	type UpdateDriverValues,
	updateDriverSchema,
} from "@/lib/validations/admin";
import type { DriverProfile } from "@/types";

const FILTERS = [
	{ value: "ALL", label: "All" },
	{ value: "PENDING", label: "Pending" },
	{ value: "APPROVED", label: "Approved" },
	{ value: "REJECTED", label: "Rejected" },
];

export function DriversTab() {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();
	const verificationStatus = searchParams.get("verificationStatus") ?? "ALL";

	const { data, isLoading } = useDrivers(verificationStatus === "ALL" ? {} : { verificationStatus });
	const [open, setOpen] = useState(false);
	const [editingDriver, setEditingDriver] = useState<DriverProfile | null>(null);
	const [deletingDriver, setDeletingDriver] = useState<DriverProfile | null>(null);
	const createDriver = useCreateDriver();
	const updateDriver = useUpdateDriver();
	const deleteDriver = useDeleteDriver();
	const verifyDriver = useVerifyDriver();
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors, isSubmitting },
	} = useForm<CreateDriverInput, unknown, CreateDriverValues>({
		resolver: zodResolver(createDriverSchema),
	});
	const {
		register: registerEdit,
		handleSubmit: handleEditSubmit,
		reset: resetEdit,
		formState: { errors: editErrors, isSubmitting: isEditing },
	} = useForm<UpdateDriverInput, unknown, UpdateDriverValues>({
		resolver: zodResolver(updateDriverSchema),
	});

	const onSubmit = async (values: CreateDriverValues) => {
		try {
			await createDriver.mutateAsync(values);
			toast.success("Driver created");
			reset();
			setOpen(false);
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not create driver");
		}
	};

	const openEditDialog = (driver: DriverProfile) => {
		resetEdit({
			name: driver.user?.name ?? "",
			email: driver.user?.email ?? "",
			phone: driver.user?.phone ?? "",
			licenseNumber: driver.licenseNumber,
			yearsOfExperience: driver.yearsOfExperience,
		});
		setEditingDriver(driver);
	};

	const onEditSubmit = async (values: UpdateDriverValues) => {
		if (!editingDriver) return;

		try {
			await updateDriver.mutateAsync({ ...values, driverId: editingDriver.id });
			toast.success("Driver profile updated");
			setEditingDriver(null);
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not update driver profile");
		}
	};

	const handleDelete = async () => {
		if (!deletingDriver) return;

		try {
			await deleteDriver.mutateAsync(deletingDriver.id);
			toast.success("Driver and account permanently deleted");
			setDeletingDriver(null);
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not delete driver");
		}
	};

	const handleVerify = async (driverId: string, status: "APPROVED" | "REJECTED") => {
		try {
			await verifyDriver.mutateAsync({
				driverId,
				verificationStatus: status,
				...(status === "REJECTED" ? { rejectionReason: "Does not meet verification standards" } : {}),
			});
			toast.success(`Driver ${status === "APPROVED" ? "approved" : "rejected"}`);
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not update driver");
		}
	};

	const updateFilter = (value: string) => {
		const params = new URLSearchParams(searchParams.toString());
		if (value === "ALL") params.delete("verificationStatus");
		else params.set("verificationStatus", value);
		router.push(`${pathname}?${params.toString()}`);
	};

	return (
		<div className="space-y-4">
			<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
				<Select defaultValue={verificationStatus} onValueChange={updateFilter}>
					<SelectTrigger className="w-48">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						{FILTERS.map((f) => (
							<SelectItem key={f.value} value={f.value}>
								{f.label}
							</SelectItem>
						))}
					</SelectContent>
				</Select>

				<Dialog open={open} onOpenChange={setOpen}>
					<DialogTrigger asChild>
						<Button className="gap-2">
							<Plus className="h-4 w-4" /> Create Driver
						</Button>
					</DialogTrigger>
					<DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-xl">
						<DialogHeader>
							<DialogTitle className="text-left text-xl">Create a driver account</DialogTitle>
							<DialogDescription className="text-left">
								Add the driver’s account and license details. The driver can be verified after creation.
							</DialogDescription>
						</DialogHeader>
						<form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
							<div className="grid gap-4 sm:grid-cols-2">
								<div className="space-y-2">
									<Label htmlFor="name">Full name</Label>
									<Input
										id="name"
										autoComplete="name"
										placeholder="Driver’s full name"
										{...register("name")}
									/>
									{errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
								</div>
								<div className="space-y-2">
									<Label htmlFor="email">Email</Label>
									<Input
										id="email"
										type="email"
										autoComplete="email"
										placeholder="driver@example.com"
										{...register("email")}
									/>
									{errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
								</div>
							</div>
							<div className="grid gap-4 sm:grid-cols-2">
								<div className="space-y-2">
									<Label htmlFor="password">Temporary password</Label>
									<Input
										id="password"
										type="password"
										autoComplete="new-password"
										placeholder="At least 6 characters"
										{...register("password")}
									/>
									{errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
								</div>
								<div className="space-y-2">
									<Label htmlFor="phone">Phone number</Label>
									<Input
										id="phone"
										type="tel"
										autoComplete="tel"
										placeholder="Driver’s phone number"
										{...register("phone")}
									/>
									{errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
								</div>
							</div>
							<div className="grid gap-4 sm:grid-cols-2">
								<div className="space-y-2">
									<Label htmlFor="licenseNumber">License number</Label>
									<Input
										id="licenseNumber"
										placeholder="Driver’s license number"
										{...register("licenseNumber")}
									/>
									{errors.licenseNumber && (
										<p className="text-sm text-destructive">{errors.licenseNumber.message}</p>
									)}
								</div>
								<div className="space-y-2">
									<Label htmlFor="yearsOfExperience">Experience (years)</Label>
									<Input
										id="yearsOfExperience"
										type="number"
										min="0"
										step="1"
										placeholder="0"
										{...register("yearsOfExperience")}
									/>
									{errors.yearsOfExperience && (
										<p className="text-sm text-destructive">{errors.yearsOfExperience.message}</p>
									)}
								</div>
							</div>
							<Button type="submit" disabled={isSubmitting} className="h-11 w-full">
								{isSubmitting ? "Creating..." : "Create driver"}
							</Button>
						</form>
					</DialogContent>
				</Dialog>
			</div>

			{!isLoading && data && (
				<DataTable
					data={data.data}
					emptyTitle="No drivers found"
					emptyDescription="Create a driver account to add the first driver."
					columns={[
						{
							header: "Name",
							cell: (d) =>
								d.user ? (
									<div className="flex items-center gap-2">
										<ProfileAvatar
											name={d.user.name}
											profileImage={d.user.profileImage}
											className="h-8 w-8"
										/>
										<span>{d.user.name}</span>
									</div>
								) : (
									"—"
								),
						},
						{ header: "License #", cell: (d) => d.licenseNumber },
						{ header: "Experience", cell: (d) => `${d.yearsOfExperience} yrs` },
						{ header: "Availability", cell: (d) => <StatusBadge status={d.availability} /> },
						{ header: "Verification", cell: (d) => <StatusBadge status={d.verificationStatus} /> },
						{
							header: "Actions",
							cell: (d) => (
								<div className="flex flex-wrap gap-2">
									<Button size="sm" variant="outline" className="gap-1" onClick={() => openEditDialog(d)}>
										<Pencil className="h-3.5 w-3.5" /> Edit
									</Button>
									<Button
										size="sm"
										variant="destructive"
										className="gap-1"
										onClick={() => setDeletingDriver(d)}
									>
										<Trash2 className="h-3.5 w-3.5" /> Delete
									</Button>
									{d.verificationStatus === "PENDING" ? (
										<>
											<Button
												size="icon"
												variant="outline"
												className="h-8 w-8 text-emerald-600"
												onClick={() => handleVerify(d.id, "APPROVED")}
												aria-label="Approve driver"
											>
												<Check className="h-4 w-4" />
											</Button>
											<Button
												size="icon"
												variant="outline"
												className="h-8 w-8 text-destructive"
												onClick={() => handleVerify(d.id, "REJECTED")}
												aria-label="Reject driver"
											>
												<X className="h-4 w-4" />
											</Button>
										</>
									) : (
										<span className="self-center text-xs text-muted-foreground">No verification action</span>
									)}
								</div>
							),
						},
					]}
				/>
			)}

			<Dialog
				open={editingDriver !== null}
				onOpenChange={(isOpen) => {
					if (!isOpen) setEditingDriver(null);
				}}
			>
				<DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-xl">
					<DialogHeader>
						<DialogTitle className="text-left text-xl">Update driver profile</DialogTitle>
						<DialogDescription className="text-left">
							Update the driver’s account contact details and license information.
						</DialogDescription>
					</DialogHeader>
					<form onSubmit={handleEditSubmit(onEditSubmit)} className="space-y-5">
						<div className="grid gap-4 sm:grid-cols-2">
							<div className="space-y-2">
								<Label htmlFor="edit-driver-name">Full name</Label>
								<Input id="edit-driver-name" {...registerEdit("name")} />
								{editErrors.name && <p className="text-sm text-destructive">{editErrors.name.message}</p>}
							</div>
							<div className="space-y-2">
								<Label htmlFor="edit-driver-email">Email</Label>
								<Input id="edit-driver-email" type="email" {...registerEdit("email")} />
								{editErrors.email && <p className="text-sm text-destructive">{editErrors.email.message}</p>}
							</div>
						</div>
						<div className="grid gap-4 sm:grid-cols-2">
							<div className="space-y-2">
								<Label htmlFor="edit-driver-phone">Phone number</Label>
								<Input id="edit-driver-phone" type="tel" {...registerEdit("phone")} />
								{editErrors.phone && <p className="text-sm text-destructive">{editErrors.phone.message}</p>}
							</div>
							<div className="space-y-2">
								<Label htmlFor="edit-driver-license">License number</Label>
								<Input id="edit-driver-license" {...registerEdit("licenseNumber")} />
								{editErrors.licenseNumber && (
									<p className="text-sm text-destructive">{editErrors.licenseNumber.message}</p>
								)}
							</div>
						</div>
						<div className="space-y-2">
							<Label htmlFor="edit-driver-experience">Experience (years)</Label>
							<Input
								id="edit-driver-experience"
								type="number"
								min="0"
								step="1"
								{...registerEdit("yearsOfExperience")}
							/>
							{editErrors.yearsOfExperience && (
								<p className="text-sm text-destructive">{editErrors.yearsOfExperience.message}</p>
							)}
						</div>
						<Button type="submit" disabled={isEditing} className="h-11 w-full">
							{isEditing ? "Saving..." : "Save changes"}
						</Button>
					</form>
				</DialogContent>
			</Dialog>

			<Dialog
				open={deletingDriver !== null}
				onOpenChange={(isOpen) => {
					if (!isOpen) setDeletingDriver(null);
				}}
			>
				<DialogContent>
					<DialogHeader>
						<DialogTitle className="text-left">Delete driver permanently?</DialogTitle>
						<DialogDescription className="text-left">
							This permanently deletes {deletingDriver?.user?.name ?? "this driver"} and their account. This
							action cannot be undone.
						</DialogDescription>
					</DialogHeader>
					<div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
						<Button type="button" variant="outline" onClick={() => setDeletingDriver(null)}>
							Cancel
						</Button>
						<Button
							type="button"
							variant="destructive"
							disabled={deleteDriver.isPending}
							onClick={handleDelete}
						>
							{deleteDriver.isPending ? "Deleting..." : "Delete permanently"}
						</Button>
					</div>
				</DialogContent>
			</Dialog>
		</div>
	);
}
