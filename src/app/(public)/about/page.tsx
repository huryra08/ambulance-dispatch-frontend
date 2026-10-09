import type { Metadata } from "next";
import { Award, HeartHandshake, Target, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
	title: "About Us",
	description: "Learn about Emergency Ambulance Dispatch's mission to make emergency ambulance access fast, transparent, and reliable.",
};

const VALUES = [
	{
		icon: Target,
		title: "Our Mission",
		description:
			"Cut the time between an emergency call and a patient reaching care — through technology that removes guesswork from dispatch.",
	},
	{
		icon: Users,
		title: "Who We Serve",
		description:
			"Patients and families who need an ambulance fast, drivers who want fair, transparent dispatching, and hospitals that need reliable intake coordination.",
	},
	{
		icon: Award,
		title: "Driver Standards",
		description:
			"Every driver on our platform is license-verified by our admin team before they can be dispatched to a single request.",
	},
	{
		icon: HeartHandshake,
		title: "Hospital Partnerships",
		description:
			"We work directly with partner hospitals so ambulances are routed to facilities with the capacity to receive the patient.",
	},
];

export default function AboutPage() {
	return (
		<div className="container py-16">
			<div className="mx-auto max-w-2xl text-center">
				<h1 className="text-4xl font-bold tracking-tight">About Emergency Ambulance Dispatch</h1>
				<p className="mt-4 text-lg text-muted-foreground">
					We built Emergency Ambulance Dispatch because every minute between a 999 call and an ambulance arriving
					matters. Our platform connects patients, drivers, hospitals, and dispatchers on one system —
					replacing phone-tag with a transparent, trackable workflow.
				</p>
			</div>

			<div className="mt-16 grid gap-6 md:grid-cols-2">
				{VALUES.map((value) => (
					<Card key={value.title}>
						<CardContent className="p-6">
							<div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
								<value.icon className="h-6 w-6" />
							</div>
							<h2 className="mt-4 text-lg font-semibold">{value.title}</h2>
							<p className="mt-2 text-sm text-muted-foreground">{value.description}</p>
						</CardContent>
					</Card>
				))}
			</div>

			<div className="mx-auto mt-16 max-w-3xl rounded-lg border bg-secondary/40 p-8 text-center">
				<p className="text-lg font-medium">
					&ldquo;The goal isn&apos;t to build the largest platform possible — it&apos;s to make sure the next
					person who needs an ambulance doesn&apos;t have to wonder if help is coming.&rdquo;
				</p>
			</div>
		</div>
	);
}
