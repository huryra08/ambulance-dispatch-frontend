import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import { AuthProvider } from "@/components/providers/auth-provider";
import { QueryProvider } from "@/lib/query-provider";
import { getSession } from "@/lib/session";
import { serverApiFetch } from "@/lib/server-api-client";
import type { User } from "@/types";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
	title: {
		default: "Emergency Ambulance Dispatch — Emergency Ambulance Dispatch System",
		template: "%s | Emergency Ambulance Dispatch",
	},
	description:
		"Request an ambulance in seconds. Emergency Ambulance Dispatch connects patients to the nearest available ambulance, tracks the trip in real time, and handles payment end to end.",
	openGraph: {
		title: "Emergency Ambulance Dispatch — Emergency Ambulance Dispatch System",
		description: "Request an ambulance in seconds and track your trip in real time.",
		type: "website",
	},
};

async function getCurrentUser(): Promise<User | null> {
	const session = await getSession();
	if (!session) return null;

	try {
		const result = await serverApiFetch<User>("/auth/me");
		return result.data;
	} catch {
		return null;
	}
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
	const user = await getCurrentUser();

	return (
		<html lang="en" className={inter.variable}>
			<body className="font-sans antialiased">
				<QueryProvider>
					<AuthProvider user={user}>
						{children}
						<Toaster richColors position="top-right" />
					</AuthProvider>
				</QueryProvider>
			</body>
		</html>
	);
}
