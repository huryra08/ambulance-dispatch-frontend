"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSendPasswordReset } from "@/hooks/use-auth";
import { type ForgotPasswordValues, forgotPasswordSchema } from "@/lib/validations/auth";

export function ForgotPasswordForm({ email }: { email: string }) {
	const router = useRouter();
	const sendPasswordReset = useSendPasswordReset();
	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm<ForgotPasswordValues>({
		resolver: zodResolver(forgotPasswordSchema),
		defaultValues: { email },
	});

	const onSubmit = async (values: ForgotPasswordValues) => {
		try {
			await sendPasswordReset.mutateAsync(values.email);
			toast.success("Password reset code sent. Check your email.");
			router.push(`/reset-password?email=${encodeURIComponent(values.email)}`);
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not request a password reset");
		}
	};

	return (
		<Card>
			<CardHeader className="text-center">
				<div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
					<Mail className="h-6 w-6 text-primary" />
				</div>
				<CardTitle className="text-2xl">Reset your password</CardTitle>
				<CardDescription>
					Enter your account email and we&apos;ll send you a 6-digit password reset code.
				</CardDescription>
			</CardHeader>
			<CardContent className="space-y-4">
				<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
					<div className="space-y-2">
						<Label htmlFor="email">Email</Label>
						<Input id="email" type="email" autoComplete="email" {...register("email")} />
						{errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
					</div>
					<Button type="submit" disabled={isSubmitting || sendPasswordReset.isPending} className="w-full">
						{isSubmitting || sendPasswordReset.isPending ? "Sending code..." : "Send reset code"}
					</Button>
				</form>
				<p className="text-center text-sm">
					<Link
						href="/login"
						className="inline-flex items-center gap-1 text-muted-foreground underline underline-offset-4"
					>
						<ArrowLeft className="h-4 w-4" />
						Back to login
					</Link>
				</p>
			</CardContent>
		</Card>
	);
}
