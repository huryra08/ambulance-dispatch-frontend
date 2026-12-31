"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api-client";
import type { Payment, PaymentGateway } from "@/types";

export function useMyPayments() {
	return useQuery({
		queryKey: ["payments", "my-payments"],
		queryFn: () => apiFetch<Payment[]>("/payments/my-payments"),
	});
}

export function useAllPayments(searchParams: Record<string, string> = {}) {
	const query = new URLSearchParams(searchParams).toString();
	return useQuery({
		queryKey: ["payments", "all", searchParams],
		queryFn: () => apiFetch<Payment[]>(`/payments/all-payments?${query}`),
	});
}

export function useInitiatePayment() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: ({ emergencyRequestId, gateway }: { emergencyRequestId: string; gateway: PaymentGateway }) =>
			apiFetch<{ bkashURL?: string; GatewayPageURL?: string; paymentID?: string }>("/payments/initiate", {
				method: "POST",
				body: { emergencyRequestId, gateway },
			}),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["payments"] }),
	});
}

export function useConfirmCashPayment() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: ({ emergencyRequestId }: { emergencyRequestId: string }) =>
			apiFetch<Payment>("/payments/cash/confirm", {
				method: "POST",
				body: { emergencyRequestId },
			}),
		onSuccess: () =>
			Promise.all([
				queryClient.invalidateQueries({ queryKey: ["emergency-requests"] }),
				queryClient.invalidateQueries({ queryKey: ["payments"] }),
			]),
	});
}
