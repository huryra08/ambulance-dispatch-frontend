"use client";

import { Ban, CheckCircle, KeyRound } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { DataTable } from "@/components/shared/data-table";
import { ProfileAvatar } from "@/components/shared/profile-avatar";
import { SearchInput } from "@/components/shared/search-input";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAdminUsers, useUpdateUserStatus } from "@/hooks/use-admin";
import { useSendPasswordReset } from "@/hooks/use-auth";

const ROLE_FILTERS = ["ALL", "USER", "DRIVER", "ADMIN"];

export function UsersTab() {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();

	const role = searchParams.get("role") ?? "ALL";
	const searchTerm = searchParams.get("searchTerm") ?? "";
	const page = searchParams.get("page") ?? "1";

	const { data, isLoading } = useAdminUsers({
		page,
		limit: "10",
		searchTerm,
		...(role !== "ALL" ? { role } : {}),
	});
	const updateStatus = useUpdateUserStatus();
	const sendPasswordReset = useSendPasswordReset();

	const updateRoleFilter = (value: string) => {
		const params = new URLSearchParams(searchParams.toString());
		if (value === "ALL") params.delete("role");
		else params.set("role", value);
		router.push(`${pathname}?${params.toString()}`);
	};

	const toggleStatus = async (userId: string, currentStatus: string) => {
		const nextStatus = currentStatus === "BLOCKED" ? "ACTIVE" : "BLOCKED";
		try {
			await updateStatus.mutateAsync({ userId, status: nextStatus });
			toast.success(nextStatus === "BLOCKED" ? "User blocked" : "User unblocked");
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not update user");
		}
	};

	const handlePasswordReset = async (email: string) => {
		try {
			await sendPasswordReset.mutateAsync(email);
			toast.success(`Password reset email sent to ${email}`);
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not send password reset email");
		}
	};

	return (
		<div className="space-y-4">
			<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
				<SearchInput placeholder="Search users by name or email..." />
				<Select defaultValue={role} onValueChange={updateRoleFilter}>
					<SelectTrigger className="w-40">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						{ROLE_FILTERS.map((r) => (
							<SelectItem key={r} value={r}>
								{r}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</div>

			{!isLoading && data && (
				<DataTable
					data={data.data}
					emptyTitle="No users found"
					emptyDescription="Try a different search term or role filter."
					columns={[
						{
							header: "Name",
							cell: (u) => (
								<div className="flex items-center gap-2">
									<ProfileAvatar name={u.name} profileImage={u.profileImage} className="h-8 w-8" />
									<span>{u.name}</span>
								</div>
							),
						},
						{ header: "Email", cell: (u) => u.email },
						{ header: "Role", cell: (u) => <StatusBadge status={u.role} /> },
						{ header: "Status", cell: (u) => <StatusBadge status={u.status} /> },
						{
							header: "Actions",
							cell: (u) => (
								<div className="flex flex-wrap gap-2">
									<Button
										size="sm"
										variant="outline"
										className="gap-1"
										disabled={sendPasswordReset.isPending}
										onClick={() => handlePasswordReset(u.email)}
									>
										<KeyRound className="h-3.5 w-3.5" />
										Reset password
									</Button>
									{u.role !== "ADMIN" && (
										<Button
											size="sm"
											variant="outline"
											className="gap-1"
											onClick={() => toggleStatus(u.id, u.status)}
										>
											{u.status === "BLOCKED" ? (
												<>
													<CheckCircle className="h-3.5 w-3.5" /> Unblock
												</>
											) : (
												<>
													<Ban className="h-3.5 w-3.5" /> Block
												</>
											)}
										</Button>
									)}
								</div>
							),
						},
					]}
				/>
			)}
		</div>
	);
}
