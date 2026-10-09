import { Siren } from "lucide-react";
import Link from "next/link";

export function Footer() {
	return (
		<footer className="border-t border-white/20 bg-[#054955] text-white">
			<div className="container grid gap-8 py-12 md:grid-cols-4">
				<div>
					<div className="flex items-center gap-2 font-bold text-white">
						<span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
							<Siren className="h-3.5 w-3.5" />
						</span>
						Emergency Ambulance Dispatch
					</div>
					<p className="mt-3 text-sm text-slate-300">
						Connecting emergencies to the nearest available ambulance, in minutes.
					</p>
				</div>

				<div>
					<h4 className="text-sm font-semibold text-white">Company</h4>
					<ul className="mt-3 space-y-2 text-sm text-slate-300">
						<li>
							<Link href="/about" className="transition-colors hover:text-white">
								About
							</Link>
						</li>
						<li>
							<Link href="/services" className="transition-colors hover:text-white">
								Services
							</Link>
						</li>
						<li>
							<Link href="/contact" className="transition-colors hover:text-white">
								Contact
							</Link>
						</li>
					</ul>
				</div>

				<div>
					<h4 className="text-sm font-semibold text-white">Support</h4>
					<ul className="mt-3 space-y-2 text-sm text-slate-300">
						<li>
							<Link href="/faq" className="transition-colors hover:text-white">
								FAQ
							</Link>
						</li>
						<li>
							<Link href="/login" className="transition-colors hover:text-white">
								Login
							</Link>
						</li>
						<li>
							<Link href="/register" className="transition-colors hover:text-white">
								Register
							</Link>
						</li>
					</ul>
				</div>

				<div>
					<h4 className="text-sm font-semibold text-white">Emergency Hotline</h4>
					<p className="mt-3 text-2xl font-bold text-rose-400">999</p>
					<p className="mt-1 text-sm text-slate-300">Available 24/7 nationwide</p>
				</div>
			</div>

			<div className="border-t border-slate-800 py-6 text-center text-xs text-slate-400">
				© {new Date().getFullYear()} Emergency Ambulance Dispatch. All rights reserved.
			</div>
		</footer>
	);
}
