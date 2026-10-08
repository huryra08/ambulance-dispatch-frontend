import type { NextResponse } from "next/server";

export function setAuthCookies(
	response: NextResponse,
	tokens: { accessToken: string; refreshToken: string },
) {
	const cookieOptions = {
		httpOnly: true,
		secure: process.env.NODE_ENV === "production",
		sameSite: "lax" as const,
		path: "/",
	};

	response.cookies.set("accessToken", tokens.accessToken, {
		...cookieOptions,
		maxAge: 60 * 60 * 24, // 1 day — matches backend JWT_ACCESS_EXPIRES_IN
	});
	response.cookies.set("refreshToken", tokens.refreshToken, {
		...cookieOptions,
		maxAge: 60 * 60 * 24 * 30, // 30 days — matches backend JWT_REFRESH_EXPIRES_IN
	});
}

export function clearAuthCookies(response: NextResponse) {
	response.cookies.delete("accessToken");
	response.cookies.delete("refreshToken");
}
