import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
	title: "Services",
	description: "Ambulance types and dispatch services offered on Emergency Ambulance Dispatch, from basic transport to ICU-equipped critical care.",
};

const SERVICES = [
	{
		name: "Basic Transport",
		description: "Non-critical transport between home and hospital, with trained attendants.",
		features: ["Trained attendant onboard", "Stretcher & wheelchair access", "Scheduled or on-demand"],
	},
	{
		name: "Advanced Life Support",
		description: "For patients needing continuous monitoring and intervention en route.",
		features: ["Cardiac monitor onboard", "Paramedic-level staff", "Priority dispatch routing"],
	},
	{
		name: "ICU Ambulance",
		description: "A mobile intensive care unit for the most critical transfers.",
		features: ["Ventilator & defibrillator", "ICU-trained staff", "Direct hospital hand-off"],
	},
	{
		name: "Neonatal Transport",
		description: "Specialized transport for newborns requiring critical care.",
		features: ["Incubator equipped", "Neonatal specialist onboard", "Temperature-controlled cabin"],
	},
];

export default function ServicesPage() {
	return (
		<div className="container py-16">
			<div className="mx-auto max-w-2xl text-center">
				<h1 className="text-4xl font-bold tracking-tight">Our Ambulance Services</h1>
				<p className="mt-4 text-lg text-muted-foreground">
					Every request is matched to the right type of ambulance for the situation — set the priority and
					our dispatchers do the rest.
				</p>
			</div>

			<div className="mt-16 grid gap-6 md:grid-cols-2">
				{SERVICES.map((service) => (
					<Card key={service.name}>
						<CardHeader>
							<CardTitle>{service.name}</CardTitle>
							<p className="text-sm text-muted-foreground">{service.description}</p>
						</CardHeader>
						<CardContent>
							<ul className="space-y-2">
								{service.features.map((feature) => (
									<li key={feature} className="flex items-center gap-2 text-sm">
										<Check className="h-4 w-4 shrink-0 text-primary" />
										{feature}
									</li>
								))}
							</ul>
						</CardContent>
					</Card>
				))}
			</div>

			<div className="mt-16 flex flex-col items-center gap-4 rounded-lg border bg-secondary/40 p-10 text-center">
				<h2 className="text-2xl font-bold">Need an ambulance right now?</h2>
				<p className="max-w-md text-muted-foreground">
					Create an account and submit an emergency request — we&apos;ll match you with the nearest available
					ambulance immediately.
				</p>
				<Button asChild size="lg">
					<Link href="/register">
						Request an ambulance <ArrowRight className="h-4 w-4" />
					</Link>
				</Button>
			</div>
		</div>
	);
}
