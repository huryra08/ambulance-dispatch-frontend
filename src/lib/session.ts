import "server-only";
import { cookies } from "next/headers";
import { jwtDecode } from "jwt-decode";
import type { Role } from "@/types";

export interface SessionPayload {
	userId: string;
	name: string;
	email: string;
	role: Role;
	exp: number;
	iat: number;
}

/**
 * Server-only: reads the accessToken httpOnly cookie and decodes its
 * payload. We only ever *decode* here (no signature check) — the actual
 * signature verification and authorization already happens on the
 * backend on every real API call. This is purely for deciding what to
 * render / where to redirect in Server Components and middleware.
 */
export async function getSession(): Promise<SessionPayload | null> {
	const cookieStore = await cookies();
	const token = cookieStore.get("accessToken")?.value;
	if (!token) return null;

	try {
		return jwtDecode<SessionPayload>(token);
	} catch {
		return null;
	}
}

export async function getAccessToken(): Promise<string | undefined> {
	const cookieStore = await cookies();
	return cookieStore.get("accessToken")?.value;
}

export async function getRefreshToken(): Promise<string | undefined> {
	const cookieStore = await cookies();
	return cookieStore.get("refreshToken")?.value;
}
