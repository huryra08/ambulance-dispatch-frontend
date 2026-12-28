"use client";

import { Bell, LogOut, Menu, User as UserIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAuth } from "@/components/providers/auth-provider";
import { ProfileAvatar } from "@/components/shared/profile-avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useNotifications } from "@/hooks/use-notifications";
import { useUiStore } from "@/stores/ui-store";

export function DashboardHeader({ profileHref }: { profileHref: string }) {
	const { user, updateUser } = useAuth();
	const { toggleSidebar } = useUiStore();
	const router = useRouter();
	const { data, error: notificationsError, isPending, refetch } = useNotifications();
	const notifications = data?.data.notifications ?? [];
	const unreadCount = data?.data.unreadCount ?? 0;

	const handleLogout = async () => {
		await fetch("/api/auth/logout", { method: "POST" });
		updateUser(null);
		toast.success("Logged out");
		router.push("/login");
		router.refresh();
	};

	return (
		<header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 text-slate-900 shadow-sm md:px-6">
			<Button
				variant="ghost"
				size="icon"
				className="text-slate-600 hover:bg-slate-100 hover:text-slate-950 md:hidden"
				onClick={toggleSidebar}
				aria-label="Toggle menu"
			>
				<Menu className="h-5 w-5" />
			</Button>

			<div className="hidden md:block" />

			<div className="flex items-center gap-2">
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button
							variant="ghost"
							size="icon"
							className="relative text-ambulance-teal hover:bg-ambulance-teal-soft hover:text-ambulance-teal"
							aria-label="Notifications"
						>
							<Bell className="h-5 w-5" />
							{unreadCount > 0 && (
								<Badge className="absolute -right-1 -top-1 h-5 w-5 justify-center rounded-full p-0 text-[10px]">
									{unreadCount}
								</Badge>
							)}
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent align="end" className="w-80">
						<DropdownMenuLabel>Notifications</DropdownMenuLabel>
						<DropdownMenuSeparator />
						{notificationsError ? (
							<div className="px-2 py-4 text-center text-sm text-destructive" role="alert">
								<p>Could not load notifications.</p>
								<DropdownMenuItem
									className="mt-2 justify-center text-foreground"
									onSelect={() => void refetch()}
								>
									Try again
								</DropdownMenuItem>
							</div>
						) : isPending ? (
							<p className="px-2 py-4 text-center text-sm text-muted-foreground">Loading notifications...</p>
						) : notifications.length === 0 ? (
							<p className="px-2 py-4 text-center text-sm text-muted-foreground">No notifications yet</p>
						) : (
							notifications.slice(0, 6).map((n) => (
								<DropdownMenuItem key={n.id} className="flex flex-col items-start gap-0.5 whitespace-normal">
									<span className="text-sm font-medium">{n.title}</span>
									<span className="text-xs text-muted-foreground">{n.message}</span>
								</DropdownMenuItem>
							))
						)}
					</DropdownMenuContent>
				</DropdownMenu>

				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button
							variant="ghost"
							className="flex items-center gap-2 px-2 text-slate-700 hover:bg-slate-100 hover:text-slate-950"
						>
							<ProfileAvatar name={user?.name} profileImage={user?.profileImage} className="h-8 w-8" />
							<span className="hidden text-sm font-medium sm:inline">{user?.name}</span>
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent align="end">
						<DropdownMenuLabel>{user?.email}</DropdownMenuLabel>
						<DropdownMenuSeparator />
						<DropdownMenuItem asChild>
							<Link href={profileHref} className="flex items-center gap-2">
								<UserIcon className="h-4 w-4" /> Profile
							</Link>
						</DropdownMenuItem>
						<DropdownMenuItem onClick={handleLogout} className="flex items-center gap-2 text-destructive">
							<LogOut className="h-4 w-4" /> Log out
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</header>
	);
}
