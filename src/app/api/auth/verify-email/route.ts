import { NextResponse } from "next/server";
import { setAuthCookies } from "@/lib/auth-cookies";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function POST(request: Request) {
	const { email, otp } = await request.json();

	const backendResponse = await fetch(`${API_BASE_URL}/auth/verify-email`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ email, otp }),
		cache: "no-store",
	});

	const result = await backendResponse.json();

	if (!backendResponse.ok || !result.success) {
		return NextResponse.json(result, { status: backendResponse.status });
	}

	const response = NextResponse.json({ success: true, message: "Email verified" });
	setAuthCookies(response, result.data);
	return response;
}
