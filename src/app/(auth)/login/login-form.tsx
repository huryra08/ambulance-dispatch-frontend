"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { type CredentialResponse, GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";
import { Lock } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useAuth } from "@/components/providers/auth-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useSendPasswordReset } from "@/hooks/use-auth";
import { type LoginValues, loginSchema } from "@/lib/validations/auth";
import type { Role, User } from "@/types";

const ROLE_HOME: Record<Role, string> = {
	ADMIN: "/admin",
	DRIVER: "/provider",
	USER: "/dashboard",
};

export function LoginForm() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const { updateUser } = useAuth();
	const redirectTo = searchParams.get("redirectTo");
	const sendPasswordReset = useSendPasswordReset();
	const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

	const {
		register,
		handleSubmit,
		getValues,
		trigger,
		formState: { errors, isSubmitting },
	} = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

	const handleForgotPassword = async () => {
		const isEmailValid = await trigger("email");
		if (!isEmailValid) return;

		try {
			await sendPasswordReset.mutateAsync(getValues("email"));
			toast.success("If an account exists for this email, a password reset message will be sent.");
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not request a password reset");
		}
	};

	const finishLogin = (user: User) => {
		updateUser(user);
		toast.success("Welcome back!");
		router.push(redirectTo || ROLE_HOME[user.role]);
		router.refresh();
	};

	const onSubmit = async (values: LoginValues) => {
		const response = await fetch("/api/auth/login", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(values),
		});
		const result = await response.json();

		if (!response.ok || !result.success) {
			toast.error(result.message || "Invalid email or password");
			return;
		}

		const meResponse = await fetch("/api/proxy/auth/me");
		const me = await meResponse.json();
		if (!meResponse.ok || !me.success || !me.data) {
			toast.error(me.message || "Could not load your account profile");
			return;
		}
		finishLogin(me.data as User);
	};

	const handleGoogleLogin = async ({ credential }: CredentialResponse) => {
		if (!credential) {
			toast.error("Google did not return an identity token. Please try again.");
			return;
		}

		try {
			const response = await fetch("/api/auth/google", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ idToken: credential }),
			});
			const result = await response.json();

			if (!response.ok || !result.success) {
				toast.error(result.message || "Could not log in with Google");
				return;
			}

			const meResponse = await fetch("/api/proxy/auth/me");
			const me = await meResponse.json();
			if (!meResponse.ok || !me.success || !me.data) {
				toast.error(me.message || "Could not load your account profile");
				return;
			}
			finishLogin(me.data as User);
		} catch {
			toast.error("Could not log in with Google. Please try again.");
		}
	};

	return (
		<Card>
			<CardHeader className="text-center">
				<CardTitle className="text-2xl">Welcome Back 👋</CardTitle>
				<CardDescription>Login to your account</CardDescription>
			</CardHeader>
			<CardContent className="space-y-6">
				<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
					<div className="space-y-2">
						<Label htmlFor="email">Email</Label>
						<Input id="email" type="email" placeholder="you@example.com" {...register("email")} />
						{errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
					</div>
					<div className="space-y-2">
						<div className="flex items-center justify-between">
							<Label htmlFor="password">Password</Label>
							<Button
								type="button"
								variant="link"
								className="h-auto p-0 text-sm font-normal"
								disabled={sendPasswordReset.isPending || isSubmitting}
								onClick={handleForgotPassword}
							>
								{sendPasswordReset.isPending ? "Sending..." : "Forgot password?"}
							</Button>
						</div>
						<Input id="password" type="password" {...register("password")} />
						{errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
					</div>
					<div className="mx-auto w-full max-w-[320px]">
						<Button
							type="submit"
							disabled={isSubmitting}
							className="w-full gap-2 bg-rose-700 text-white shadow-sm hover:bg-rose-800"
						>
							<Lock className="h-4 w-4" />
							{isSubmitting ? "Logging in..." : "Login"}
						</Button>
					</div>
				</form>

				<div className="relative">
					<Separator />
					<span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-3 text-xs text-muted-foreground">
						OR
					</span>
				</div>

				{googleClientId ? (
					<div className="mx-auto flex w-full max-w-[320px] justify-center">
						<GoogleOAuthProvider clientId={googleClientId} locale="en">
							<GoogleLogin
								onSuccess={handleGoogleLogin}
								onError={() => toast.error("Google sign-in was canceled or couldn't start.")}
								text="signin_with"
								theme="outline"
								shape="rectangular"
								width={320}
							/>
						</GoogleOAuthProvider>
					</div>
				) : (
					<p className="text-center text-sm text-destructive" role="alert">
						Google sign-in is unavailable. Configure NEXT_PUBLIC_GOOGLE_CLIENT_ID to enable it.
					</p>
				)}
				<p className="text-center text-sm text-muted-foreground">
					Don&apos;t have an account?{" "}
					<Link href="/register" className="font-medium text-foreground underline underline-offset-4">
						Sign up
					</Link>
				</p>
			</CardContent>
		</Card>
	);
}
