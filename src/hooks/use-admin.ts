"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api-client";
import type { AuditLog, DashboardStats, User } from "@/types";

export function useDashboardStats() {
	return useQuery({
		queryKey: ["admin", "dashboard-stats"],
		queryFn: () => apiFetch<DashboardStats>("/admin/dashboard-stats"),
	});
}

export function useAuditLogs(searchParams: Record<string, string> = {}) {
	const query = new URLSearchParams(searchParams).toString();
	return useQuery({
		queryKey: ["admin", "audit-logs", searchParams],
		queryFn: () => apiFetch<AuditLog[]>(`/admin/audit-logs?${query}`),
	});
}

export function useAdminUsers(searchParams: Record<string, string> = {}) {
	const query = new URLSearchParams(searchParams).toString();
	return useQuery({
		queryKey: ["admin", "users", searchParams],
		queryFn: () => apiFetch<User[]>(`/admin/users?${query}`),
	});
}

export function useUpdateUserStatus() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: ({ userId, status }: { userId: string; status: string }) =>
			apiFetch<User>(`/admin/users/${userId}/status`, { method: "PATCH", body: { status } }),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin", "users"] }),
	});
}
