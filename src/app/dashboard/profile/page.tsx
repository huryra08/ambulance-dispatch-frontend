import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { ProfileForm } from "@/components/shared/profile-form";

export const metadata: Metadata = { title: "Profile & Settings" };

export default function UserProfilePage() {
	return (
		<div>
			<PageHeader title="Profile & Settings" description="Manage your account details and password." />
			<ProfileForm />
		</div>
	);
}
