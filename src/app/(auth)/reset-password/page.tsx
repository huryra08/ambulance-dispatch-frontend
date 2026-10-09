import type { Metadata } from "next";
import { ResetPasswordForm } from "./reset-password-form";

export const metadata: Metadata = {
	title: "Set a New Password",
	description: "Verify your reset code and choose a new password.",
};

export default async function ResetPasswordPage({
	searchParams,
}: {
	searchParams: Promise<{ email?: string }>;
}) {
	const { email } = await searchParams;

	return <ResetPasswordForm email={email ?? ""} />;
}
