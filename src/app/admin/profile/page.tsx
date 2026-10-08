import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { ProfileForm } from "@/components/shared/profile-form";

export const metadata: Metadata = { title: "My Profile" };

export default function AdminProfilePage() {
	return (
		<div>
			<PageHeader title="My Profile" description="Manage your account details and password." />
			<ProfileForm />
		</div>
	);
}
