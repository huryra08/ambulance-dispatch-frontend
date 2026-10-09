import type { Metadata } from "next";
import { RegisterForm } from "./register-form";

export const metadata: Metadata = {
	title: "Create an Account",
	description: "Sign up for Emergency Ambulance Dispatch to request ambulances and track your trips in real time.",
};

export default function RegisterPage() {
	return <RegisterForm />;
}
