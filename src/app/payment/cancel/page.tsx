import type { Metadata } from "next";
import Link from "next/link";
import { XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Payment Cancelled" };

export default function PaymentCancelPage() {
	return (
		<div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
			<div className="rounded-full bg-amber-100 p-4">
				<XCircle className="h-10 w-10 text-amber-600" />
			</div>
			<h1 className="text-2xl font-bold tracking-tight">Payment cancelled</h1>
			<p className="max-w-sm text-muted-foreground">
				Your payment was not completed. No charge was made — you can try again any time from your trip history.
			</p>
			<div className="flex gap-3">
				<Button asChild variant="outline">
					<Link href="/">Back to home</Link>
				</Button>
				<Button asChild>
					<Link href="/dashboard">Go to dashboard</Link>
				</Button>
			</div>
		</div>
	);
}
