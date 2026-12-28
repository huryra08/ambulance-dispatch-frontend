import { Phone, Siren } from "lucide-react";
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
		<header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 text-slate-900 shadow-sm backdrop-blur">
			<div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
				<Link
					href="/"
					className="flex shrink-0 items-center gap-2 text-sm font-bold text-slate-900 sm:text-base"
				>
					<span className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-600 text-white">
						<Siren className="h-4 w-4" />
					</span>
					<span className="hidden sm:inline">Emergency Ambulance Dispatch</span>
					<span className="sm:hidden">Emergency Dispatch</span>
				</Link>

				<nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
					{NAV_LINKS.map((link) => (
						<Link
							key={link.href}
							href={link.href}
							className="text-sm font-medium text-slate-600 transition-colors hover:text-rose-700"
						>
							{link.label}
						</Link>
					))}
				</nav>

				<div className="flex shrink-0 items-center gap-2 sm:gap-3">
					<a
						href="tel:999"
						className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-rose-600 px-2.5 text-xs font-semibold text-white transition-colors hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700 sm:px-3 sm:text-sm"
						aria-label="Emergency SOS, call 999"
					>
						<Phone className="h-3.5 w-3.5" aria-hidden="true" />
						<span className="sm:hidden">999</span>
						<span className="hidden sm:inline">Emergency SOS: 999</span>
					</a>
					{session ? (
						<Button asChild size="sm" className="bg-rose-600 text-white hover:bg-rose-700">
							<Link href={ROLE_HOME[session.role] ?? "/dashboard"}>Dashboard</Link>
						</Button>
					) : (
						<>
							<Button
								asChild
								variant="outline"
								size="sm"
								className="hidden border-slate-300 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 sm:inline-flex"
							>
								<Link href="/login">Log in</Link>
							</Button>
							<Button asChild size="sm" className="bg-rose-600 text-white hover:bg-rose-700">
								<Link href="/register">Sign up</Link>
							</Button>
						</>
					)}
				</div>
			</div>
		</header>
	);
}
