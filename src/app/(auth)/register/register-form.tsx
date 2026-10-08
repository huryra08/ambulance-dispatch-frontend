"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { type RegisterValues, registerSchema } from "@/lib/validations/auth";

export function RegisterForm() {
	const router = useRouter();

	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm<RegisterValues>({ resolver: zodResolver(registerSchema) });

	const onSubmit = async (values: RegisterValues) => {
		const response = await fetch("/api/auth/register", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(values),
		});
		const result = await response.json();

		if (!response.ok || !result.success) {
			toast.error(result.message || "Could not create your account");
			return;
		}

		toast.success("We've emailed you a verification code");
		router.push(`/verify-email?email=${encodeURIComponent(values.email)}`);
	};

	return (
		<Card>
			<CardHeader className="text-center">
				<CardTitle className="text-2xl">Create your account</CardTitle>
				<CardDescription>Request an ambulance in seconds, anywhere in the city</CardDescription>
			</CardHeader>
			<CardContent className="space-y-6">
				<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
					<div className="space-y-2">
						<Label htmlFor="name">Full name</Label>
						<Input id="name" {...register("name")} />
						{errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
					</div>
					<div className="space-y-2">
						<Label htmlFor="email">Email</Label>
						<Input id="email" type="email" {...register("email")} />
						{errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
					</div>
					<div className="space-y-2">
						<Label htmlFor="phone">Phone (optional)</Label>
						<Input id="phone" {...register("phone")} />
						{errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
					</div>
					<div className="space-y-2">
						<Label htmlFor="password">Password</Label>
						<Input id="password" type="password" {...register("password")} />
						{errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
					</div>
					<Button
						type="submit"
						disabled={isSubmitting}
						className="w-full gap-2 bg-rose-700 text-white shadow-sm hover:bg-rose-800"
					>
						<UserPlus className="h-4 w-4" />
						{isSubmitting ? "Creating account..." : "Create account"}
					</Button>
				</form>

				<p className="text-center text-sm text-muted-foreground">
					Already have an account?{" "}
					<Link href="/login" className="font-medium text-foreground underline underline-offset-4">
						Log in
					</Link>
				</p>
			</CardContent>
		</Card>
	);
}
