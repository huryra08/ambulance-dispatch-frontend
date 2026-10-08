"use client";

import { useRef } from "react";
import { toast } from "sonner";
import { FileCheck2, ShieldAlert, ShieldCheck, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StatusBadge } from "@/components/shared/status-badge";
import { useMyDriverProfile, useUpdateAvailability, useUpdateLicensePhoto } from "@/hooks/use-drivers";

const VERIFICATION_COPY: Record<string, { icon: typeof ShieldCheck; text: string; tone: string }> = {
	APPROVED: { icon: ShieldCheck, text: "Verified — you can receive dispatches", tone: "text-emerald-600" },
	PENDING: { icon: ShieldAlert, text: "Pending review by an admin", tone: "text-amber-600" },
	REJECTED: { icon: ShieldAlert, text: "Rejected — update your license photo and try again", tone: "text-red-600" },
};

export function DriverAvailabilityCard() {
	const { data, isLoading } = useMyDriverProfile();
	const updateAvailability = useUpdateAvailability();
	const updateLicensePhoto = useUpdateLicensePhoto();
	const fileInputRef = useRef<HTMLInputElement>(null);

	if (isLoading || !data) return null;

	const driver = data.data;
	const verification = VERIFICATION_COPY[driver.verificationStatus];

	const handleAvailabilityChange = async (value: string) => {
		try {
			await updateAvailability.mutateAsync(value);
			toast.success(`You are now ${value.toLowerCase()}`);
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not update availability");
		}
	};

	const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (!file) return;

		try {
			await updateLicensePhoto.mutateAsync(file);
			toast.success("License photo updated — pending re-verification");
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not upload license photo");
		}
	};

	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-base">Availability & Verification</CardTitle>
			</CardHeader>
			<CardContent className="grid gap-6 sm:grid-cols-2">
				<div className="space-y-3">
					<p className="text-sm font-medium">Availability</p>
					<Select
						value={driver.availability}
						onValueChange={handleAvailabilityChange}
						disabled={driver.availability === "ON_TRIP" || updateAvailability.isPending}
					>
						<SelectTrigger className="w-48">
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="AVAILABLE">Available</SelectItem>
							<SelectItem value="OFFLINE">Offline</SelectItem>
							{driver.availability === "ON_TRIP" && <SelectItem value="ON_TRIP">On trip</SelectItem>}
						</SelectContent>
					</Select>
					{driver.availability === "ON_TRIP" && (
						<p className="text-xs text-muted-foreground">
							You&apos;re on an active trip — this updates automatically when it&apos;s completed.
						</p>
					)}

					<div className="flex items-center gap-2 pt-2">
						<verification.icon className={`h-4 w-4 ${verification.tone}`} />
						<span className={`text-sm ${verification.tone}`}>{verification.text}</span>
					</div>
					{driver.rejectionReason && (
						<p className="text-xs text-muted-foreground">Reason: {driver.rejectionReason}</p>
					)}
				</div>

				<div className="space-y-3">
					<p className="text-sm font-medium">License photo</p>
					{driver.licensePhoto ? (
						<div className="flex items-center gap-2 text-sm text-muted-foreground">
							<FileCheck2 className="h-4 w-4" /> License photo on file
						</div>
					) : (
						<p className="text-sm text-muted-foreground">No license photo uploaded yet.</p>
					)}
					<input
						ref={fileInputRef}
						type="file"
						accept="image/jpeg,image/png,image/webp"
						className="hidden"
						onChange={handleFileChange}
					/>
					<Button
						type="button"
						variant="outline"
						size="sm"
						className="gap-2"
						disabled={updateLicensePhoto.isPending}
						onClick={() => fileInputRef.current?.click()}
					>
						<Upload className="h-4 w-4" />
						{updateLicensePhoto.isPending ? "Uploading..." : "Upload new license photo"}
					</Button>
					<div className="pt-1">
						<StatusBadge status={driver.verificationStatus} />
					</div>
				</div>
			</CardContent>
		</Card>
	);
}
