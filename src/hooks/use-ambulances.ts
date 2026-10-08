"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api-client";
import type { Ambulance } from "@/types";

export function useAmbulances(searchParams: Record<string, string> = {}) {
	const query = new URLSearchParams(searchParams).toString();
	return useQuery({
		queryKey: ["ambulances", searchParams],
		queryFn: () => apiFetch<Ambulance[]>(`/ambulances?${query}`),
	});
}

export function useCreateAmbulance() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (payload: Record<string, unknown>) =>
			apiFetch<Ambulance>("/ambulances", { method: "POST", body: payload }),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["ambulances"] }),
	});
}

export function useUpdateAmbulance() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: ({ id, ...body }: { id: string; [key: string]: unknown }) =>
			apiFetch<Ambulance>(`/ambulances/${id}`, { method: "PATCH", body }),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["ambulances"] }),
	});
}
