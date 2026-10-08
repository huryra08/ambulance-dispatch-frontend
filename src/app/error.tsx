"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GlobalError({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	useEffect(() => {
		console.error(error);
	}, [error]);

	return (
		<div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
			<div className="rounded-full bg-destructive/10 p-4">
				<AlertTriangle className="h-8 w-8 text-destructive" />
			</div>
			<h1 className="text-2xl font-bold tracking-tight">Something went wrong</h1>
			<p className="max-w-sm text-muted-foreground">
				An unexpected error occurred while loading this page. You can try again, or head back to the homepage.
			</p>
			<div className="flex gap-3">
				<Button variant="outline" onClick={() => reset()}>
					Try again
				</Button>
				<Button asChild>
					<a href="/">Back to home</a>
				</Button>
			</div>
		</div>
	);
}
