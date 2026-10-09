import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
	title: "Contact Us",
	description: "Get in touch with Emergency Ambulance Dispatch for partnerships, support, or emergency service integration.",
};

const CONTACT_DETAILS = [
	{ icon: Phone, label: "24/7 Dispatch Hotline", value: "999 / 16263" },
	{ icon: Mail, label: "Email", value: "support@rapidcare-dispatch.example" },
	{ icon: MapPin, label: "Head Office", value: "Gulshan Avenue, Dhaka 1212, Bangladesh" },
];

export default function ContactPage() {
	return (
		<div className="container py-16">
			<div className="mx-auto max-w-2xl text-center">
				<h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Get in touch</h1>
				<p className="mt-3 text-muted-foreground">
					Questions about partnering a hospital, onboarding your ambulance fleet, or reporting an issue? Send us
					a message and our team will respond within one business day.
				</p>
			</div>

			<div className="mx-auto mt-12 grid max-w-4xl gap-8 md:grid-cols-5">
				<div className="space-y-6 md:col-span-2">
					{CONTACT_DETAILS.map((item) => (
						<Card key={item.label}>
							<CardContent className="flex items-start gap-3 p-4">
								<item.icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
								<div>
									<p className="text-sm font-medium">{item.label}</p>
									<p className="text-sm text-muted-foreground">{item.value}</p>
								</div>
							</CardContent>
						</Card>
					))}
				</div>

				<Card className="md:col-span-3">
					<CardContent className="p-6">
						<ContactForm />
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
