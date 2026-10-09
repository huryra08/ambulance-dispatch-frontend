"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, KeyRound } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useResetPassword } from "@/hooks/use-auth";
import { type ResetPasswordValues, resetPasswordSchema } from "@/lib/validations/auth";

export function ResetPasswordForm({ email }: { email: string }) {
	const router = useRouter();
	const resetPassword = useResetPassword();
	const {
		register,
		handleSubmit,
		watch,
		formState: { errors, isSubmitting },
	} = useForm<ResetPasswordValues>({
		resolver: zodResolver(resetPasswordSchema),
		defaultValues: { email, otp: "", newPassword: "" },
	});
	const currentEmail = watch("email") || email;

	const onSubmit = async (values: ResetPasswordValues) => {
		try {
			await resetPassword.mutateAsync(values);
			toast.success("Your password has been reset. You can now log in.");
			router.push("/login");
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not reset your password");
		}
	};

	return (
		<Card>
			<CardHeader className="text-center">
				<div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
					<KeyRound className="h-6 w-6 text-primary" />
				</div>
				<CardTitle className="text-2xl">Choose a new password</CardTitle>
				<CardDescription>Enter the 6-digit code from your email and choose a new password.</CardDescription>
			</CardHeader>
			<CardContent className="space-y-4">
				<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
					<div className="space-y-2">
						<Label htmlFor="email">Email</Label>
						<Input id="email" type="email" autoComplete="email" {...register("email")} />
						{errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
					</div>
					<div className="space-y-2">
						<Label htmlFor="otp">Reset code</Label>
						<Input
							id="otp"
							inputMode="numeric"
							autoComplete="one-time-code"
							maxLength={6}
							placeholder="123456"
							className="text-center text-lg tracking-[0.5em]"
							{...register("otp")}
						/>
						{errors.otp && <p className="text-sm text-destructive">{errors.otp.message}</p>}
					</div>
					<div className="space-y-2">
						<Label htmlFor="newPassword">New password</Label>
						<Input
							id="newPassword"
							type="password"
							autoComplete="new-password"
							{...register("newPassword")}
						/>
						{errors.newPassword && <p className="text-sm text-destructive">{errors.newPassword.message}</p>}
					</div>
					<Button type="submit" disabled={isSubmitting || resetPassword.isPending} className="w-full">
						{isSubmitting || resetPassword.isPending ? "Resetting password..." : "Reset password"}
					</Button>
				</form>
				<p className="text-center text-sm">
					<Link
						href={`/forgot-password?email=${encodeURIComponent(currentEmail)}`}
						className="inline-flex items-center gap-1 text-muted-foreground underline underline-offset-4"
					>
						<ArrowLeft className="h-4 w-4" />
						Request a new code
					</Link>
				</p>
			</CardContent>
		</Card>
	);
}
