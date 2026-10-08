"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api-client";
import type { UpdateDriverValues } from "@/lib/validations/admin";
import type { DriverProfile } from "@/types";

export function useDrivers(searchParams: Record<string, string>) {
	const query = new URLSearchParams(searchParams).toString();
	return useQuery({
		queryKey: ["drivers", searchParams],
		queryFn: () => apiFetch<DriverProfile[]>(`/drivers?${query}`),
	});
}

export function useMyDriverProfile() {
	return useQuery({
		queryKey: ["drivers", "me"],
		queryFn: () => apiFetch<DriverProfile>("/drivers/me"),
	});
}

export function useCreateDriver() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (payload: Record<string, unknown>) =>
			apiFetch<DriverProfile>("/drivers", { method: "POST", body: payload }),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["drivers"] }),
	});
}

export function useUpdateDriver() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: ({ driverId, ...payload }: UpdateDriverValues & { driverId: string }) =>
			apiFetch<DriverProfile>(`/drivers/${driverId}`, { method: "PATCH", body: payload }),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["drivers"] }),
	});
}

export function useDeleteDriver() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (driverId: string) =>
			apiFetch<null>(`/drivers/${driverId}`, { method: "DELETE" }),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["drivers"] }),
	});
}

export function useVerifyDriver() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: ({ driverId, verificationStatus, rejectionReason }: { driverId: string; verificationStatus: string; rejectionReason?: string }) =>
			apiFetch<DriverProfile>(`/drivers/${driverId}/verify`, {
				method: "PATCH",
				body: { verificationStatus, rejectionReason },
			}),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["drivers"] }),
	});
}

export function useUpdateAvailability() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (availability: string) =>
			apiFetch<DriverProfile>("/drivers/me/availability", { method: "PATCH", body: { availability } }),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["drivers", "me"] }),
	});
}

export function useUpdateLicensePhoto() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (file: File) => {
			const formData = new FormData();
			formData.append("licensePhoto", file);
			return apiFetch<DriverProfile>("/drivers/me/license-photo", {
				method: "PATCH",
				body: formData,
				isFormData: true,
			});
		},
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["drivers", "me"] }),
	});
}
