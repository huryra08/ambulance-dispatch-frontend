import type { Metadata } from "next";
import { VerifyEmailForm } from "./verify-email-form";

export const metadata: Metadata = {
	title: "Verify Your Email",
};

export default function VerifyEmailPage({
	searchParams,
}: {
	searchParams: { email?: string };
}) {
	return <VerifyEmailForm email={searchParams.email ?? ""} />;
}
