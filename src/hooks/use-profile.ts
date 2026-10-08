"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/providers/auth-provider";
import { apiFetch } from "@/lib/api-client";
import { refreshImageUrl, resolveProfileImageUrl } from "@/lib/utils";
import type { User } from "@/types";

export function useUpdateProfile() {
	const queryClient = useQueryClient();
	const router = useRouter();
	const { user, updateUser } = useAuth();
	return useMutation({
		mutationFn: (payload: { name: string; phone?: string }) =>
			apiFetch<User>("/users/me", { method: "PATCH", body: payload }),
		onSuccess: (response) => {
			const updatedUser = { ...user, ...response.data };
			updateUser(updatedUser);
			queryClient.invalidateQueries();
			router.refresh();
		},
	});
}

export function useUpdateAvatar() {
	const queryClient = useQueryClient();
	const router = useRouter();
	const { user, updateUser } = useAuth();
	return useMutation({
		mutationFn: (file: File) => {
			const formData = new FormData();
			formData.append("avatar", file);
			return apiFetch<User>("/users/me/avatar", { method: "PATCH", body: formData, isFormData: true });
		},
		onSuccess: (response) => {
			const updatedUser = { ...user, ...response.data };
			const imageUrl = resolveProfileImageUrl(updatedUser.profileImage);
			updateUser({
				...updatedUser,
				profileImage: imageUrl ? refreshImageUrl(imageUrl) : null,
			});
			queryClient.invalidateQueries();
			router.refresh();
		},
	});
}

export function useChangePassword() {
	return useMutation({
		mutationFn: (payload: { oldPassword: string; newPassword: string }) =>
			apiFetch<null>("/auth/change-password", { method: "PATCH", body: payload }),
	});
}
