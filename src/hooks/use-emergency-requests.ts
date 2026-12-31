"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api-client";
import type { EmergencyRequest } from "@/types";

export function useEmergencyRequests(searchParams: Record<string, string>) {
	const query = new URLSearchParams(searchParams).toString();
	return useQuery({
		queryKey: ["emergency-requests", searchParams],
		queryFn: () => apiFetch<EmergencyRequest[]>(`/emergency-requests?${query}`),
	});
}

export function useMyRequests() {
	return useQuery({
		queryKey: ["emergency-requests", "my-requests"],
		queryFn: () => apiFetch<EmergencyRequest[]>("/emergency-requests/my-requests"),
	});
}

export function useDriverAssignedRequests() {
	return useQuery({
		queryKey: ["emergency-requests", "driver-assigned"],
		queryFn: () => apiFetch<EmergencyRequest[]>("/emergency-requests/driver/assigned"),
	});
}

export function useEmergencyRequest(id: string | undefined) {
	return useQuery({
		queryKey: ["emergency-requests", id],
		queryFn: () => apiFetch<EmergencyRequest>(`/emergency-requests/${id}`),
		enabled: !!id,
	});
}

export function useCreateEmergencyRequest() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (payload: Record<string, unknown>) =>
			apiFetch<EmergencyRequest>("/emergency-requests", { method: "POST", body: payload }),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["emergency-requests"] }),
	});
}

export function useAssignAmbulance() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: ({ id, ambulanceId }: { id: string; ambulanceId: string }) =>
			apiFetch<EmergencyRequest>(`/emergency-requests/${id}/assign`, {
				method: "POST",
				body: { ambulanceId },
			}),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["emergency-requests"] }),
	});
}

export function useUpdateRequestStatus() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: ({
			id,
			...body
		}: {
			id: string;
			status: string;
			hospitalId?: string;
			distanceKm?: number;
			fareAmount?: number;
		}) => apiFetch<EmergencyRequest>(`/emergency-requests/${id}/status`, { method: "PATCH", body }),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["emergency-requests"] }),
	});
}

export function useUpdateRequestDestination() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: ({
			id,
			destination,
		}: {
			id: string;
			destination:
				| { hospitalId: string }
				| {
						newHospital: {
							name: string;
							address: string;
							contactNumber: string;
							lat: number;
							lng: number;
						};
				  };
		}) =>
			apiFetch<EmergencyRequest>(`/emergency-requests/${id}/destination`, {
				method: "PATCH",
				body: destination,
			}),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["emergency-requests"] }),
	});
}

export function useCancelRequest() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: ({ id, cancelReason }: { id: string; cancelReason: string }) =>
			apiFetch<EmergencyRequest>(`/emergency-requests/${id}/cancel`, {
				method: "PATCH",
				body: { cancelReason },
			}),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["emergency-requests"] }),
	});
}
