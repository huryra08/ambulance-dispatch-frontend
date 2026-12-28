import {
	Activity,
	ArrowRight,
	BadgeCheck,
	Clock3,
	HeartPulse,
	Hospital,
	MapPin,
	Navigation,
	Phone,
	ShieldCheck,
	Siren,
	Timer,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
	title: "Emergency Ambulance Dispatch",
	description:
		"Request a verified ambulance in seconds, track the trip live from pickup to hospital, and get help when every second counts.",
};

const STATS = [
	{ icon: Timer, value: "< 3 min", label: "Average dispatch time" },
	{ icon: BadgeCheck, value: "100%", label: "Verified drivers" },
	{ icon: Hospital, value: "24+", label: "Partner hospitals" },
	{ icon: Clock3, value: "24/7", label: "Service availability" },
];

const STEPS = [
	{
		icon: Siren,
		number: "01 / REQUEST",
		title: "Submit an emergency request",
		description: "Tell us the patient's condition, pickup location, and priority level in just a few steps.",
	},
	{
		icon: Navigation,
		number: "02 / DISPATCH",
		title: "We dispatch the nearest ambulance",
		description: "Our dispatch team matches you with the closest available verified ambulance and crew.",
	},
	{
		icon: MapPin,
		number: "03 / TRACK",
		title: "Track the trip live",
		description: "Follow the ambulance in real time from pickup to hospital, right from your dashboard.",
	},
];

const FEATURES = [
	{
		icon: Activity,
		title: "Real-time status tracking",
		description: "Live ETA, turn-by-turn tracking, and clear updates at every step.",
	},
	{
		icon: ShieldCheck,
		title: "Verified, certified crews",
		description: "Vetted ambulance partners and qualified emergency medical teams.",
	},
	{
		icon: Hospital,
		title: "Integrated hospital network",
		description: "Connected partner hospitals help coordinate a smoother arrival.",
	},
];

function StatCard({ stat }: { stat: (typeof STATS)[number] }) {
	return (
		<div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white/95 p-3 shadow-lg shadow-slate-900/10 backdrop-blur">
			<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
				<stat.icon className="h-4 w-4" aria-hidden="true" />
			</span>
			<div>
				<p className="text-lg font-bold leading-tight text-slate-900">{stat.value}</p>
				<p className="text-xs leading-snug text-slate-500">{stat.label}</p>
			</div>
		</div>
	);
}

export default function HomePage() {
	return (
		<>
			<section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-br from-white via-slate-50 to-teal-50/70">
				<div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 md:grid-cols-[0.95fr_1.05fr] md:gap-6 lg:gap-10 lg:px-8 lg:py-24">
					<div className="relative z-10">
						<div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600 shadow-sm">
							<HeartPulse className="h-4 w-4 text-rose-700" aria-hidden="true" />
							Rapid response dispatch · 24/7 nationwide
						</div>
						<h1 className="mt-6 max-w-2xl text-3xl font-extrabold leading-[1.08] tracking-tight text-slate-950 lg:text-[3.55rem]">
							Every second counts.
							<span className="mt-1 block text-rose-700">We get you there faster.</span>
						</h1>
						<p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
							Request a verified ambulance in seconds, track your ride from pickup to hospital, and get
							critical updates in one place.
						</p>
						<div className="mt-8 flex flex-col gap-3 sm:flex-row">
							<Button
								asChild
								size="lg"
								className="bg-rose-600 text-white shadow-lg shadow-rose-900/20 hover:bg-rose-700"
							>
								<Link href="/register">
									Get started now <ArrowRight className="h-4 w-4" aria-hidden="true" />
								</Link>
							</Button>
							<Button asChild size="lg" variant="outline" className="bg-white/70">
								<Link href="#how-it-works">
									<span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-white">
										<ArrowRight className="h-3 w-3" aria-hidden="true" />
									</span>
									How it works
								</Link>
							</Button>
						</div>
						<div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-200/80 pt-5 text-xs font-medium text-slate-600 sm:text-sm">
							<span className="inline-flex items-center gap-1.5">
								<BadgeCheck className="h-4 w-4 text-teal-700" aria-hidden="true" />
								Verified ambulance partners
							</span>
							<span className="inline-flex items-center gap-1.5">
								<Clock3 className="h-4 w-4 text-teal-700" aria-hidden="true" />
								24/7 dispatch support
							</span>
							<span className="inline-flex items-center gap-1.5">
								<Activity className="h-4 w-4 text-teal-700" aria-hidden="true" />
								Live trip updates
							</span>
						</div>
					</div>

					<div className="relative mx-auto w-full max-w-[570px] pb-3 lg:pb-0">
						<div className="relative rounded-[2rem] border border-white bg-white p-2.5 shadow-2xl shadow-teal-950/10 sm:p-4">
							<div className="relative aspect-[1.04/1] overflow-hidden rounded-[1.4rem] bg-slate-100">
								<Image
									src="/dispatch-route-map.jpeg"
									alt="Map showing an ambulance en route to a hospital with its live route and ETA"
									fill
									sizes="(max-width: 1024px) 90vw, 42vw"
									className="object-cover"
									priority
								/>
								<div className="absolute left-3 top-3 flex items-center gap-2 rounded-xl border border-white/80 bg-white/95 px-3 py-2 shadow-md sm:left-5 sm:top-5">
									<span className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-50 text-rose-700">
										<Navigation className="h-4 w-4" aria-hidden="true" />
									</span>
									<span>
										<span className="block text-xs font-bold text-slate-900">AMB-04</span>
										<span className="block text-[10px] text-slate-500">En route · ETA 2m 45s</span>
									</span>
								</div>
							</div>
						</div>

						<div className="mt-4 grid grid-cols-2 gap-3 md:hidden">
							{STATS.map((stat) => (
								<StatCard key={stat.label} stat={stat} />
							))}
						</div>
						<div className="pointer-events-none absolute -right-3 top-4 hidden w-48 space-y-3 md:block xl:-right-8">
							{STATS.slice(0, 2).map((stat) => (
								<StatCard key={stat.label} stat={stat} />
							))}
						</div>
						<div className="pointer-events-none absolute -left-5 bottom-7 hidden w-48 space-y-3 md:block xl:-left-10">
							{STATS.slice(2).map((stat) => (
								<StatCard key={stat.label} stat={stat} />
							))}
						</div>
					</div>
				</div>
			</section>

			<section id="how-it-works" className="scroll-mt-24 bg-white py-16 sm:py-20">
				<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
					<div className="mx-auto max-w-2xl text-center">
						<span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-rose-700">
							3-step workflow
						</span>
						<h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
							How Emergency Ambulance Dispatch works
						</h2>
						<p className="mt-3 text-slate-600">
							Three simple steps from emergency to hospital, fully tracked end to end.
						</p>
					</div>
					<div className="mt-10 grid gap-4 md:grid-cols-3">
						{STEPS.map((step) => (
							<article
								key={step.number}
								className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg hover:shadow-slate-900/5"
							>
								<div className="flex items-center justify-between">
									<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-700">
										<step.icon className="h-5 w-5" aria-hidden="true" />
									</span>
									<span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold tracking-wide text-slate-600">
										{step.number}
									</span>
								</div>
								<h3 className="mt-5 text-lg font-bold text-slate-900">{step.title}</h3>
								<p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
							</article>
						))}
					</div>
				</div>
			</section>

			<section className="bg-gradient-to-b from-slate-50 to-white py-16 sm:py-20">
				<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
					<div className="text-center">
						<h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
							Features &amp; Trust Badges
						</h2>
						<p className="mt-3 text-slate-600">Reliable support, from the first call to hospital arrival.</p>
					</div>
					<div className="mt-9 grid gap-4 md:grid-cols-3">
						{FEATURES.map((feature) => (
							<article
								key={feature.title}
								className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
							>
								<span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
									<feature.icon className="h-5 w-5" aria-hidden="true" />
								</span>
								<div>
									<h3 className="font-bold text-slate-900">{feature.title}</h3>
									<p className="mt-1 text-sm leading-6 text-slate-600">{feature.description}</p>
								</div>
							</article>
						))}
					</div>

					<div className="relative mt-12 overflow-hidden rounded-3xl bg-[#063f46] px-6 py-10 text-center text-white shadow-xl shadow-teal-950/15 sm:px-10 sm:py-12">
						<div
							className="pointer-events-none absolute inset-0 opacity-20"
							style={{
								backgroundImage:
									"radial-gradient(ellipse at 12% 110%, #20aaa2 0, transparent 45%), radial-gradient(ellipse at 90% -20%, #20aaa2 0, transparent 40%)",
							}}
							aria-hidden="true"
						/>
						<div className="relative">
							<a
								href="tel:999"
								className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-teal-50 transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
							>
								<Phone className="h-3.5 w-3.5" aria-hidden="true" />
								Urgent assistance? Call 999 anytime
							</a>
							<h2 className="text-2xl font-bold sm:text-3xl">Ready when you need us most</h2>
							<p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-teal-50/80 sm:text-base">
								Create your account now so there&apos;s no delay when an emergency happens.
							</p>
							<div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
								<Button
									asChild
									size="lg"
									className="bg-rose-600 text-white shadow-lg shadow-black/15 hover:bg-rose-700"
								>
									<Link href="/register">
										Create free account <ArrowRight className="h-4 w-4" aria-hidden="true" />
									</Link>
								</Button>
								<Button
									asChild
									size="lg"
									variant="outline"
									className="border-white/30 bg-white/5 text-white hover:bg-white/10 hover:text-white"
								>
									<Link href="/services">Download Mobile App</Link>
								</Button>
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	);
}
