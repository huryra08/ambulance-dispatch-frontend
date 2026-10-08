import Link from "next/link";
import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
	return (
		<div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
			<div className="rounded-full bg-secondary p-4">
				<SearchX className="h-8 w-8 text-muted-foreground" />
			</div>
			<h1 className="text-4xl font-bold tracking-tight">404</h1>
			<p className="max-w-sm text-muted-foreground">
				We couldn&apos;t find the page you&apos;re looking for. It may have been moved or no longer exists.
			</p>
			<Button asChild>
				<Link href="/">Back to home</Link>
			</Button>
		</div>
	);
}
