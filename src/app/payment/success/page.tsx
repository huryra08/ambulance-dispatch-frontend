import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Payment Successful" };


export default function PaymentSuccessPage({
	searchParams,
}: {
	searchParams: { paymentID?: string; tran_id?: string };
}) {
	const reference = searchParams.paymentID || searchParams.tran_id;

	return (
		<div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
			<div className="rounded-full bg-emerald-100 p-4">
				<CheckCircle2 className="h-10 w-10 text-emerald-600" />
			</div>
			<h1 className="text-2xl font-bold tracking-tight">Payment successful</h1>
			<p className="max-w-sm text-muted-foreground">
				Thank you — your trip fare has been paid successfully.
				{reference && (
					<>
						<br />
						Reference: <span className="font-mono text-foreground">{reference}</span>
					</>
				)}
			</p>
			<div className="flex gap-3">
				<Button asChild variant="outline">
					<Link href="/">Back to home</Link>
				</Button>
				<Button asChild className="bg-emerald-600 text-white shadow-sm hover:bg-emerald-700">
					<Link href="/dashboard/payments">View payment history</Link>
				</Button>
			</div>
		</div>
	);
}
