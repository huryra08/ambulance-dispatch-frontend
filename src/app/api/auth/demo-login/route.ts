import { NextResponse } from "next/server";
import { setAuthCookies } from "@/lib/auth-cookies";
import type { Role } from "@/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

const DEMO_CREDENTIALS: Record<Role, { email?: string; password?: string }> = {
	ADMIN: {
		email: process.env.DEMO_ADMIN_EMAIL,
		password: process.env.DEMO_ADMIN_PASSWORD,
	},
	USER: {
		email: process.env.DEMO_USER_EMAIL,
		password: process.env.DEMO_USER_PASSWORD,
	},
	DRIVER: {
		email: process.env.DEMO_DRIVER_EMAIL,
		password: process.env.DEMO_DRIVER_PASSWORD,
	},
};


export async function POST(request: Request) {
	const { role } = (await request.json()) as { role: Role };

	const credentials = DEMO_CREDENTIALS[role];

	if (!credentials?.email || !credentials?.password) {
		return NextResponse.json(
			{
				success: false,
				message: `No demo ${role} account is configured. Set DEMO_${role}_EMAIL / DEMO_${role}_PASSWORD in the frontend's .env.local.`,
			},
			{ status: 400 },
		);
	}

	const backendResponse = await fetch(`${API_BASE_URL}/auth/login`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(credentials),
		cache: "no-store",
	});

	const result = await backendResponse.json();

	if (!backendResponse.ok || !result.success) {
		return NextResponse.json(result, { status: backendResponse.status });
	}

	const response = NextResponse.json({ success: true, message: "Logged in", role });
	setAuthCookies(response, result.data);
	return response;
}
