import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Frequently Asked Questions",
	description: "Answers to common questions about requesting an ambulance, pricing, and how Emergency Ambulance Dispatch works.",
};

const FAQS = [
	{
		q: "How fast can an ambulance reach me?",
		a: "Dispatch time depends on the nearest available ambulance's distance from your pickup location and current traffic, but our priority-based assignment always routes CRITICAL requests first.",
	},
	{
		q: "How is the fare calculated?",
		a: "The fare is based on trip distance and ambulance type (Basic, Advanced Life Support, ICU, or Neonatal) and is finalized once the driver confirms the destination hospital.",
	},
	{
		q: "What payment methods are supported?",
		a: "You can pay securely after your trip is completed using bKash or SSLCommerz, both in test/sandbox mode on this demo deployment.",
	},
	{
		q: "Can I request an ambulance on behalf of someone else?",
		a: "Yes — when creating a request you provide the patient's details directly, which can be different from your own account information.",
	},
	{
		q: "How are drivers verified?",
		a: "Every driver uploads a license photo which an administrator reviews and approves before that driver can be dispatched to a real request.",
	},
	{
		q: "Can I cancel a request after submitting it?",
		a: "Yes, a request can be cancelled any time before it's completed, from your dashboard's request detail page.",
	},
];

export default function FaqPage() {
	return (
		<div className="container py-16">
			<div className="mx-auto max-w-2xl text-center">
				<h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Frequently asked questions</h1>
				<p className="mt-3 text-muted-foreground">Everything you need to know before your first trip.</p>
			</div>

			<div className="mx-auto mt-12 max-w-3xl divide-y rounded-lg border">
				{FAQS.map((item) => (
					<div key={item.q} className="p-6">
						<h2 className="font-semibold">{item.q}</h2>
						<p className="mt-2 text-sm text-muted-foreground">{item.a}</p>
					</div>
				))}
			</div>
		</div>
	);
}
