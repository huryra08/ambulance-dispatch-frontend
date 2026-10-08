import { z } from "zod";

export const loginSchema = z.object({
	email: z.string().min(1, "Email is required").email("Enter a valid email"),
	password: z.string().min(1, "Password is required"),
});
export type LoginValues = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
	name: z.string().min(2, "Name must be at least 2 characters"),
	email: z.string().email("Enter a valid email"),
	phone: z.string().min(6, "Enter a valid phone number").optional().or(z.literal("")),
	password: z.string().min(6, "Password must be at least 6 characters"),
});
export type RegisterValues = z.infer<typeof registerSchema>;

export const verifyEmailSchema = z.object({
	otp: z.string().length(6, "Enter the 6-digit code"),
});
export type VerifyEmailValues = z.infer<typeof verifyEmailSchema>;

export const forgotPasswordSchema = z.object({
	email: z.string().email("Enter a valid email"),
});
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

export const resetPasswordSchema = z.object({
	email: z.string().email("Enter a valid email"),
	otp: z.string().length(6, "Enter the 6-digit code"),
	newPassword: z.string().min(6, "Password must be at least 6 characters"),
});
export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;
