import type { Metadata } from "next";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
	title: "Log In",
	description: "Log in to RapidCare Dispatch to request an ambulance, manage your fleet, or review dispatch activity.",
};

export default function LoginPage() {
	return <LoginForm />;
}
