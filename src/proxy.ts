import { jwtDecode } from "jwt-decode";
import { type NextRequest, NextResponse } from "next/server";
import type { Role } from "@/types";

interface TokenPayload {
	userId: string;
	role: Role;
	exp: number;
}

const ROLE_HOME: Record<Role, string> = {
	ADMIN: "/admin",
	DRIVER: "/provider",
	USER: "/dashboard",
};

const PROTECTED_PREFIXES: { prefix: string; roles: Role[] }[] = [
	{ prefix: "/admin", roles: ["ADMIN"] },
	{ prefix: "/provider", roles: ["DRIVER"] },
	{ prefix: "/dashboard", roles: ["USER"] },
];

export function proxy(request: NextRequest) {
	const { pathname } = request.nextUrl;

	const matchedRule = PROTECTED_PREFIXES.find((rule) => pathname.startsWith(rule.prefix));
	if (!matchedRule) return NextResponse.next();

	const token = request.cookies.get("accessToken")?.value;

	if (!token) {
		const loginUrl = new URL("/login", request.url);
		loginUrl.searchParams.set("redirectTo", pathname);
		return NextResponse.redirect(loginUrl);
	}

	try {
		const payload = jwtDecode<TokenPayload>(token);

		
		if (payload.exp * 1000 < Date.now()) {
			const loginUrl = new URL("/login", request.url);
			loginUrl.searchParams.set("redirectTo", pathname);
			return NextResponse.redirect(loginUrl);
		}

		if (!matchedRule.roles.includes(payload.role)) {
			return NextResponse.redirect(new URL(ROLE_HOME[payload.role], request.url));
		}

		return NextResponse.next();
	} catch {
		const loginUrl = new URL("/login", request.url);
		loginUrl.searchParams.set("redirectTo", pathname);
		return NextResponse.redirect(loginUrl);
	}
}

export const config = {
	matcher: ["/admin/:path*", "/provider/:path*", "/dashboard/:path*"],
};
