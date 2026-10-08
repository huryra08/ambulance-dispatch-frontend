import { NextResponse } from "next/server";
import { setAuthCookies } from "@/lib/auth-cookies";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function POST(request: Request) {
	const { email, password } = await request.json();

	const backendResponse = await fetch(`${API_BASE_URL}/auth/login`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ email, password }),
		cache: "no-store",
	});

	const result = await backendResponse.json();

	if (!backendResponse.ok || !result.success) {
		return NextResponse.json(result, { status: backendResponse.status });
	}

	const response = NextResponse.json({ success: true, message: "Logged in" });
	setAuthCookies(response, result.data);
	return response;
}
