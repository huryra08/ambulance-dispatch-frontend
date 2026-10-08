"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api-client";
import type { AppNotification } from "@/types";

export interface NotificationsResponse {
	notifications: AppNotification[];
	unreadCount: number;
}

export function useNotifications() {
	return useQuery({
		queryKey: ["notifications"],
		queryFn: () => apiFetch<NotificationsResponse>("/notifications"),
		refetchInterval: 30_000,
	});
}

export function useMarkAllNotificationsRead() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: () => apiFetch<null>("/notifications/read-all", { method: "PATCH" }),
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ["notifications"] }),
	});
}
