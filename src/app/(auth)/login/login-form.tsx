"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { type CredentialResponse, GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";
import { LoaderCircle, Lock, ShieldCheck, Truck, UserRound } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useAuth } from "@/components/providers/auth-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { DEMO_ACCOUNTS, DEMO_PASSWORD, type DemoAccountRole } from "@/lib/constants/demo-credentials";
import { type LoginValues, loginSchema } from "@/lib/validations/auth";
import type { Role, User } from "@/types";

const ROLE_HOME: Record<Role, string> = {
	ADMIN: "/admin",
	DRIVER: "/provider",
	USER: "/dashboard",
};

const DEMO_ACCOUNT_ICONS = {
	USER: UserRound,
	DRIVER: Truck,
	ADMIN: ShieldCheck,
};

export function LoginForm() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const { updateUser } = useAuth();
	const [pendingDemo, setPendingDemo] = useState<DemoAccountRole | null>(null);
	const redirectTo = searchParams.get("redirectTo");
	const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

	const {
		register,
		handleSubmit,
		setValue,
		formState: { errors, isSubmitting },
	} = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });
	const isLoginPending = isSubmitting || pendingDemo !== null;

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

	const onDemoLogin = async (role: DemoAccountRole, email: string) => {
		if (isLoginPending) return;

		setPendingDemo(role);
		setValue("email", email);
		setValue("password", DEMO_PASSWORD);
		try {
			await handleSubmit(onSubmit)();
		} finally {
			setPendingDemo(null);
		}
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
							<Button asChild variant="link" className="h-auto p-0 text-sm font-normal">
								<Link href="/forgot-password">Forgot password?</Link>
							</Button>
						</div>
						<Input id="password" type="password" {...register("password")} />
						{errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
					</div>
					<div className="mx-auto w-full max-w-[320px]">
						<Button
							type="submit"
							disabled={isLoginPending}
							className="w-full gap-2 bg-rose-700 text-white shadow-sm hover:bg-rose-800"
						>
							<Lock className="h-4 w-4" />
							{isLoginPending ? "Logging in..." : "Login"}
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
						{isLoginPending ? (
							<output className="flex h-10 w-full items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-sm text-slate-500">
								Sign-in in progress
							</output>
						) : (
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
						)}
					</div>
				) : (
					<p className="text-center text-sm text-destructive" role="alert">
						Google sign-in is unavailable. Configure NEXT_PUBLIC_GOOGLE_CLIENT_ID to enable it.
					</p>
				)}

				<div className="relative">
					<Separator />
					<span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-3 text-xs text-muted-foreground">
						Try a demo account
					</span>
				</div>

				<fieldset className="space-y-2 border-0 p-0">
					<legend className="sr-only">Demo accounts</legend>
					{DEMO_ACCOUNTS.map((account) => {
						const Icon = DEMO_ACCOUNT_ICONS[account.role];
						const isThisDemoPending = pendingDemo === account.role && isLoginPending;

						return (
							<Button
								key={account.role}
								type="button"
								variant="outline"
								disabled={isLoginPending}
								aria-busy={isThisDemoPending}
								onClick={() => onDemoLogin(account.role, account.email)}
								className="h-auto min-h-16 w-full justify-start whitespace-normal border border-slate-200 bg-white px-3 py-2.5 text-left text-slate-900 hover:border-rose-200 hover:bg-rose-50"
							>
								<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-rose-700">
									{isThisDemoPending ? (
										<LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
									) : (
										<Icon className="h-4 w-4" aria-hidden="true" />
									)}
								</span>
								<span className="min-w-0">
									<span className="block font-semibold">{account.label}</span>
									<span className="block whitespace-nowrap text-xs font-normal text-slate-500">
										{account.description}
									</span>
								</span>
							</Button>
						);
					})}
				</fieldset>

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
