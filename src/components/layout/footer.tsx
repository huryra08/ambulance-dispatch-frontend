import { Siren } from "lucide-react";
import Link from "next/link";

export function Footer() {
	return (
		<footer className="border-t border-teal-950 bg-[#062f35] text-white">
			<div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
				<div>
					<div className="flex items-center gap-2 font-bold text-white">
						<span className="flex h-7 w-7 items-center justify-center rounded-full bg-rose-600 text-white">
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
					<a
						href="tel:999"
						className="mt-3 inline-block text-2xl font-bold text-rose-400 transition-colors hover:text-rose-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-300"
					>
						999
					</a>
					<p className="mt-1 text-sm text-slate-300">Available 24/7 nationwide</p>
				</div>
			</div>

			<div className="border-t border-white/10 py-6 text-center text-xs text-slate-400">
				© {new Date().getFullYear()} Emergency Ambulance Dispatch. All rights reserved.
			</div>
		</footer>
	);
}
