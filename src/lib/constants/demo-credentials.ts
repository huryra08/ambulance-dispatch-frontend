export const DEMO_PASSWORD = "Demo@12345";

export const DEMO_ACCOUNTS = [
	{
		role: "USER",
		label: "Demo User",
		description: "Request and track an ambulance.",
		email: "demo.user@ambulance.app",
	},
	{
		role: "DRIVER",
		label: "Demo Driver",
		description: "Accept and manage dispatches.",
		email: "demo.driver@ambulance.app",
	},
	{
		role: "ADMIN",
		label: "Demo Admin",
		description: "Manage users, drivers, and requests.",
		email: "demo.admin@ambulance.app",
	},
] as const;

export type DemoAccountRole = (typeof DEMO_ACCOUNTS)[number]["role"];
