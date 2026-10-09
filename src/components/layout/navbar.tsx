import { Siren } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getSession } from "@/lib/session";

const NAV_LINKS = [
	{ href: "/about", label: "About" },
	{ href: "/services", label: "Services" },
	{ href: "/faq", label: "FAQ" },
	{ href: "/contact", label: "Contact" },
];

const ROLE_HOME: Record<string, string> = {
	ADMIN: "/admin",
	DRIVER: "/provider",
	USER: "/dashboard",
};

export async function Navbar() {
	const session = await getSession();

	return (
		<header className="sticky top-0 z-40 border-b border-white/20 bg-[#054955] text-white shadow-sm">
			<div className="container flex h-16 items-center justify-between">
				<Link href="/" className="flex items-center gap-2 text-lg font-bold text-white">
					<span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
						<Siren className="h-4 w-4" />
					</span>
					Emergency Ambulance Dispatch
				</Link>

				<nav className="hidden items-center gap-6 md:flex">
					{NAV_LINKS.map((link) => (
						<Link
							key={link.href}
							href={link.href}
							className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
						>
							{link.label}
						</Link>
					))}
				</nav>

				<div className="flex items-center gap-3">
					{session ? (
						<Button asChild size="sm">
							<Link href={ROLE_HOME[session.role] ?? "/dashboard"}>Go to Dashboard</Link>
						</Button>
					) : (
						<>
							<Button
								asChild
								variant="outline"
								size="sm"
								className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
							>
								<Link href="/login">Log in</Link>
							</Button>
							<Button asChild size="sm">
								<Link href="/register">Sign up</Link>
							</Button>
						</>
					)}
				</div>
			</div>
		</header>
	);
}
