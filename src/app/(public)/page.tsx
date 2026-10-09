import Link from "next/link";
import type { Metadata } from "next";
import { Activity, ArrowRight, Clock, MapPin, ShieldCheck, Siren, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
	title: "Request an Ambulance in Seconds",
	description:
		"Emergency Ambulance Dispatch connects patients to the nearest available ambulance, tracks the trip in real time, and handles payment end to end.",
};

const STEPS = [
	{
		icon: Siren,
		title: "Submit an emergency request",
		description: "Tell us the patient's condition, pickup location, and priority level — it takes under a minute.",
	},
	{
		icon: MapPin,
		title: "We dispatch the nearest ambulance",
		description: "Our team matches you with the closest available, verified ambulance and driver.",
	},
	{
		icon: Activity,
		title: "Track the trip live",
		description: "Follow the ambulance from pickup to hospital, stage by stage, right from your dashboard.",
	},
];

const STATS = [
	{ label: "Avg. dispatch time", value: "< 3 min" },
	{ label: "Verified drivers", value: "100%" },
	{ label: "Partner hospitals", value: "24+" },
	{ label: "Service availability", value: "24/7" },
];

export default function HomePage() {
	return (
		<>
			<section className="bg-gradient-to-b from-primary/5 to-background">
				<div className="container grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
					<div>
						<span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
							<Siren className="h-4 w-4" /> Emergency Ambulance Dispatch
						</span>
						<h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
							Every second counts. <br /> We get you there faster.
						</h1>
						<p className="mt-4 max-w-lg text-lg text-muted-foreground">
							Request a verified ambulance in seconds, track it live from pickup to hospital, and pay
							securely — all from one dashboard.
						</p>
						<div className="mt-8 flex flex-wrap gap-3">
							<Button asChild size="lg">
								<Link href="/register">
									Get started <ArrowRight className="h-4 w-4" />
								</Link>
							</Button>
							<Button asChild size="lg" variant="outline">
								<Link href="/services">How it works</Link>
							</Button>
						</div>
					</div>

					<Card className="border-primary/20 bg-card/80 shadow-lg">
						<CardContent className="grid grid-cols-2 gap-6 p-8">
							{STATS.map((stat) => (
								<div key={stat.label}>
									<p className="text-3xl font-bold text-primary">{stat.value}</p>
									<p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
								</div>
							))}
						</CardContent>
					</Card>
				</div>
			</section>

			<section className="container py-16">
				<div className="mx-auto max-w-2xl text-center">
					<h2 className="text-3xl font-bold">How Emergency Ambulance Dispatch works</h2>
					<p className="mt-3 text-muted-foreground">
						Three steps from emergency to hospital, fully tracked end to end.
					</p>
				</div>

				<div className="mt-12 grid gap-6 md:grid-cols-3">
					{STEPS.map((step, index) => (
						<Card key={step.title}>
							<CardContent className="p-6">
								<div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
									<step.icon className="h-6 w-6" />
								</div>
								<p className="mt-4 text-sm font-semibold text-primary">Step {index + 1}</p>
								<h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
								<p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
							</CardContent>
						</Card>
					))}
				</div>
			</section>

			<section className="bg-secondary/40 py-16">
				<div className="container grid gap-8 md:grid-cols-3">
					<Card>
						<CardContent className="p-6">
							<Clock className="h-8 w-8 text-primary" />
							<h3 className="mt-4 font-semibold">Real-time status</h3>
							<p className="mt-2 text-sm text-muted-foreground">
								Follow every stage — en route, pickup, hospital — without calling anyone.
							</p>
						</CardContent>
					</Card>
					<Card>
						<CardContent className="p-6">
							<ShieldCheck className="h-8 w-8 text-primary" />
							<h3 className="mt-4 font-semibold">Verified drivers</h3>
							<p className="mt-2 text-sm text-muted-foreground">
								Every driver is license-verified by our admin team before going live.
							</p>
						</CardContent>
					</Card>
					<Card>
						<CardContent className="p-6">
							<Stethoscope className="h-8 w-8 text-primary" />
							<h3 className="mt-4 font-semibold">Hospital network</h3>
							<p className="mt-2 text-sm text-muted-foreground">
								Connected to partner hospitals with live bed capacity on file.
							</p>
						</CardContent>
					</Card>
				</div>
			</section>

			<section className="container py-16 text-center">
				<h2 className="text-3xl font-bold">Ready when you need us</h2>
				<p className="mx-auto mt-3 max-w-xl text-muted-foreground">
					Create your account now so there&apos;s no delay when an emergency happens.
				</p>
				<Button asChild size="lg" className="mt-6">
					<Link href="/register">
						Create your account <ArrowRight className="h-4 w-4" />
					</Link>
				</Button>
			</section>
		</>
	);
}
