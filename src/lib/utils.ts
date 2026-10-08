import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export function resolveProfileImageUrl(src?: string | null) {
	if (!src) return undefined;
	if (/^(https?:|data:|blob:)/i.test(src)) return src;

	const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
	if (!apiBaseUrl) return src;

	return new URL(src, `${new URL(apiBaseUrl).origin}/`).toString();
}

export function refreshImageUrl(src: string) {
	const url = new URL(src);
	url.searchParams.set("v", Date.now().toString());
	return url.toString();
}
