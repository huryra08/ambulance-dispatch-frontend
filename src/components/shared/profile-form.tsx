"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Camera, User as UserIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/components/providers/auth-provider";
import { useChangePassword, useUpdateAvatar, useUpdateProfile } from "@/hooks/use-profile";
import { type ChangePasswordValues, type UpdateProfileValues, changePasswordSchema, updateProfileSchema } from "@/lib/validations/profile";
import { resolveProfileImageUrl } from "@/lib/utils";

export function ProfileForm() {
	const { user } = useAuth();
	const fileInputRef = useRef<HTMLInputElement>(null);
	const previewUrlRef = useRef<string | null>(null);
	const [preview, setPreview] = useState<string | null>(null);

	const updateProfile = useUpdateProfile();
	const updateAvatar = useUpdateAvatar();
	const changePassword = useChangePassword();
	const profileImage = resolveProfileImageUrl(user?.profileImage);

	const profileForm = useForm<UpdateProfileValues>({
		resolver: zodResolver(updateProfileSchema),
		defaultValues: { name: user?.name ?? "", phone: user?.phone ?? "" },
	});

	const passwordForm = useForm<ChangePasswordValues>({ resolver: zodResolver(changePasswordSchema) as any });

	const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;

		if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
			toast.error("Choose a JPEG, PNG, or WEBP image");
			return;
		}
		if (file.size > 5 * 1024 * 1024) {
			toast.error("Image must be 5MB or smaller");
			return;
		}

		if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
		const previewUrl = URL.createObjectURL(file);
		previewUrlRef.current = previewUrl;
		setPreview(previewUrl);

		try {
			await updateAvatar.mutateAsync(file);
			setPreview(null);
			toast.success("Avatar updated");
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not upload avatar");
			setPreview(null);
		} finally {
			URL.revokeObjectURL(previewUrl);
			previewUrlRef.current = null;
		}
	};

	const onProfileSubmit = async (values: UpdateProfileValues) => {
		try {
			await updateProfile.mutateAsync(values);
			toast.success("Profile updated");
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not update profile");
		}
	};

	const onPasswordSubmit = async (values: ChangePasswordValues) => {
		try {
			await changePassword.mutateAsync(values);
			toast.success("Password changed");
			passwordForm.reset();
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not change password");
		}
	};

	return (
		<div className="grid gap-6 lg:grid-cols-3">
			<Card className="lg:col-span-1">
				<CardHeader>
					<CardTitle className="text-base">Profile photo</CardTitle>
				</CardHeader>
				<CardContent className="flex flex-col items-center gap-4">
					<div className="relative">
						<Avatar className="h-28 w-28">
							<AvatarImage src={preview ?? profileImage} alt={user?.name} />
							<AvatarFallback>
								<UserIcon className="h-10 w-10" />
							</AvatarFallback>
						</Avatar>
						<button
							type="button"
							onClick={() => fileInputRef.current?.click()}
							className="absolute bottom-0 right-0 rounded-full bg-primary p-2 text-primary-foreground shadow"
							aria-label="Change avatar"
						>
							<Camera className="h-4 w-4" />
						</button>
						<input
							ref={fileInputRef}
							type="file"
							accept="image/jpeg,image/png,image/webp"
							className="hidden"
							onChange={handleAvatarChange}
						/>
					</div>
					{updateAvatar.isPending && <p className="text-xs text-muted-foreground">Uploading...</p>}
					<p className="text-center text-xs text-muted-foreground">JPEG, PNG or WEBP. Max 5MB.</p>
				</CardContent>
			</Card>

			<div className="space-y-6 lg:col-span-2">
				<Card>
					<CardHeader>
						<CardTitle className="text-base">Personal information</CardTitle>
					</CardHeader>
					<CardContent>
						<form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-4">
							<div className="space-y-2">
								<Label htmlFor="name">Full name</Label>
								<Input id="name" {...profileForm.register("name")} />
								{profileForm.formState.errors.name && (
									<p className="text-sm text-destructive">{profileForm.formState.errors.name.message}</p>
								)}
							</div>
							<div className="space-y-2">
								<Label htmlFor="phone">Phone</Label>
								<Input id="phone" {...profileForm.register("phone")} />
								{profileForm.formState.errors.phone && (
									<p className="text-sm text-destructive">{profileForm.formState.errors.phone.message}</p>
								)}
							</div>
							<div className="space-y-2">
								<Label>Email</Label>
								<Input value={user?.email ?? ""} disabled />
								<p className="text-xs text-muted-foreground">Email cannot be changed.</p>
							</div>
							<Button type="submit" disabled={profileForm.formState.isSubmitting}>
								{profileForm.formState.isSubmitting ? "Saving..." : "Save changes"}
							</Button>
						</form>
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<CardTitle className="text-base">Change password</CardTitle>
					</CardHeader>
					<CardContent>
						<form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-4">
							<div className="space-y-2">
								<Label htmlFor="oldPassword">Current password</Label>
								<Input id="oldPassword" type="password" {...passwordForm.register("oldPassword")} />
								{passwordForm.formState.errors.oldPassword && (
									<p className="text-sm text-destructive">
										{passwordForm.formState.errors.oldPassword.message}
									</p>
								)}
							</div>
							<div className="space-y-2">
								<Label htmlFor="newPassword">New password</Label>
								<Input id="newPassword" type="password" {...passwordForm.register("newPassword")} />
								{passwordForm.formState.errors.newPassword && (
									<p className="text-sm text-destructive">
										{passwordForm.formState.errors.newPassword.message}
									</p>
								)}
							</div>
							<div className="space-y-2">
								<Label htmlFor="confirmPassword">Confirm new password</Label>
								<Input id="confirmPassword" type="password" {...passwordForm.register("confirmPassword")} />
								{passwordForm.formState.errors.confirmPassword && (
									<p className="text-sm text-destructive">
										{passwordForm.formState.errors.confirmPassword.message}
									</p>
								)}
							</div>
							<Button type="submit" variant="outline" disabled={passwordForm.formState.isSubmitting}>
								{passwordForm.formState.isSubmitting ? "Updating..." : "Change password"}
							</Button>
						</form>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
