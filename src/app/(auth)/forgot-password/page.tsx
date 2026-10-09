import type { Metadata } from "next";
import { ForgotPasswordForm } from "./forgot-password-form";

export const metadata: Metadata = {
	title: "Forgot Password",
	description: "Request a code to reset your Emergency Ambulance Dispatch password.",
};

export default async function ForgotPasswordPage({
	searchParams,
}: {
	searchParams: Promise<{ email?: string }>;
}) {
	const { email } = await searchParams;

	return <ForgotPasswordForm email={email ?? ""} />;
}
