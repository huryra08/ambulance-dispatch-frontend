import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { ProfileForm } from "@/components/shared/profile-form";
import { DriverAvailabilityCard } from "./driver-availability-card";

export const metadata: Metadata = { title: "Profile & Availability" };

export default function ProviderProfilePage() {
	return (
		<div className="space-y-6">
			<PageHeader
				title="Profile & Availability"
				description="Manage your account, verification status, and whether you can receive new dispatches."
			/>
			<DriverAvailabilityCard />
			<ProfileForm />
		</div>
	);
}
