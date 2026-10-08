"use client";

import { useMutation } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api-client";

export function useSendPasswordReset() {
	return useMutation({
		mutationFn: (email: string) =>
			apiFetch<null>("/auth/forgot-password", { method: "POST", body: { email } }),
	});
}
