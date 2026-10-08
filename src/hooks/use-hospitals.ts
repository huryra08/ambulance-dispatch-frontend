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

export function useCreateHospital() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (payload: Record<string, unknown>) =>
			apiFetch<Hospital>("/hospitals", { method: "POST", body: payload }),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["hospitals"] }),
	});
}
