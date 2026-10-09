import Link from "next/link";
import { Siren } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
	return (
		<div className="flex min-h-screen flex-col items-center justify-center bg-secondary/30 px-4 py-12">
			<Link href="/" className="mb-8 flex items-center gap-2 font-bold text-xl">
				<span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
					<Siren className="h-5 w-5" />
				</span>
				Emergency Ambulance Dispatch
			</Link>
			<div className="w-full max-w-md">{children}</div>
		</div>
	);
}
