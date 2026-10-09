"use client";

import { useMutation } from "@tanstack/react-query";
import { parseApiResponse } from "@/lib/api-client";
import type { ResetPasswordValues } from "@/lib/validations/auth";

async function postPasswordRequest(path: "forgot-password" | "reset-password", body: unknown) {
	const response = await fetch(`/api/auth/${path}`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(body),
		cache: "no-store",
	});

	return parseApiResponse<null>(response);
}

export function useSendPasswordReset() {
	return useMutation({
		mutationFn: (email: string) => postPasswordRequest("forgot-password", { email }),
	});
}

export function useResetPassword() {
	return useMutation({
		mutationFn: (payload: ResetPasswordValues) => postPasswordRequest("reset-password", payload),
	});
}
