"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { resolveProfileImageUrl } from "@/lib/utils";

export function ProfileAvatar({
	name,
	profileImage,
	className,
}: {
	name?: string | null;
	profileImage?: string | null;
	className?: string;
}) {
	return (
		<Avatar className={className}>
			<AvatarImage src={resolveProfileImageUrl(profileImage)} alt={name ?? "Profile"} />
			<AvatarFallback>{name?.trim().charAt(0).toUpperCase() || "U"}</AvatarFallback>
		</Avatar>
	);
}
