import { NextResponse } from "next/server";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function POST(request: Request) {
	const payload = await request.json();

	const backendResponse = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
		cache: "no-store",
	});

	const result = await backendResponse.json();
	return NextResponse.json(result, { status: backendResponse.status });
}
