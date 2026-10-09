"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { type VerifyEmailValues, verifyEmailSchema } from "@/lib/validations/auth";

export function VerifyEmailForm({ email }: { email: string }) {
	const router = useRouter();

	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm<VerifyEmailValues>({ resolver: zodResolver(verifyEmailSchema) as any });

	const onSubmit = async (values: VerifyEmailValues) => {
		const response = await fetch("/api/auth/verify-email", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ email, otp: values.otp }),
		});
		const result = await response.json();

		if (!response.ok || !result.success) {
			toast.error(result.message || "Invalid or expired code");
			return;
		}

		toast.success("Email verified! Welcome to Emergency Ambulance Dispatch.");
		router.push("/dashboard");
		router.refresh();
	};

	return (
		<Card>
			<CardHeader className="text-center">
				<div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
					<MailCheck className="h-6 w-6 text-primary" />
				</div>
				<CardTitle className="text-2xl">Check your email</CardTitle>
				<CardDescription>
					We sent a 6-digit code to <span className="font-medium text-foreground">{email || "your email"}</span>
				</CardDescription>
			</CardHeader>
			<CardContent>
				<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
					<div className="space-y-2">
						<Label htmlFor="otp">Verification code</Label>
						<Input
							id="otp"
							inputMode="numeric"
							maxLength={6}
							placeholder="123456"
							className="text-center text-lg tracking-[0.5em]"
							{...register("otp")}
						/>
						{errors.otp && <p className="text-sm text-destructive">{errors.otp.message}</p>}
					</div>
					<Button type="submit" disabled={isSubmitting} className="w-full">
						{isSubmitting ? "Verifying..." : "Verify email"}
					</Button>
				</form>
			</CardContent>
		</Card>
	);
}
