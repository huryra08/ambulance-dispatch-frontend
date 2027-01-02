"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api-client";
import type { Hospital } from "@/types";

export function useHospitals(searchParams: Record<string, string> = {}) {
	const query = new URLSearchParams(searchParams).toString();
	return useQuery({
		queryKey: ["hospitals", searchParams],
		queryFn: () => apiFetch<Hospital[]>(`/hospitals?${query}`),
	});
}

export function useActiveHospitals() {
	return useQuery({
		queryKey: ["hospitals", "active"],
		queryFn: () => apiFetch<Hospital[]>("/hospitals/active"),
	});
}

export function useCreateHospital() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (payload: Record<string, unknown>) =>
			apiFetch<Hospital>("/hospitals", { method: "POST", body: payload }),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["hospitals"] }),
	});
}

export function useApproveHospital() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (hospitalId: string) =>
			apiFetch<Hospital>(`/hospitals/${hospitalId}`, { method: "PATCH", body: { isActive: true } }),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["hospitals"] }),
	});
}
