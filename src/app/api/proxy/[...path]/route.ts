import { cookies } from "next/headers";
import { type NextRequest, NextResponse } from "next/server";

const BACKEND_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL as string;


async function forward(request: NextRequest, path: string[]) {
	const cookieStore = await cookies();
	const accessToken = cookieStore.get("accessToken")?.value;
	const targetUrl = `${BACKEND_BASE_URL}/${path.join("/")}${request.nextUrl.search}`;

	const headers: Record<string, string> = {};
	if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

	const contentType = request.headers.get("content-type") || "";
	let body: BodyInit | undefined;

	if (request.method !== "GET" && request.method !== "HEAD") {
		if (contentType.includes("multipart/form-data")) {
			body = await request.formData();
		} else {
			headers["Content-Type"] = "application/json";
			body = await request.text();
		}
	}

	const backendResponse = await fetch(targetUrl, {
		method: request.method,
		headers,
		body,
		cache: "no-store",
	});

	const data = await backendResponse.json().catch(() => ({}));
	return NextResponse.json(data, { status: backendResponse.status });
}

export async function GET(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
	const { path } = await context.params;
	return forward(request, path);
}
export async function POST(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
	const { path } = await context.params;
	return forward(request, path);
}
export async function PATCH(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
	const { path } = await context.params;
	return forward(request, path);
}
export async function DELETE(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
	const { path } = await context.params;
	return forward(request, path);
}
