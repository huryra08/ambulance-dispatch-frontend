import "server-only";
import { getAccessToken } from "@/lib/session";
import { type ApiResponse, buildRequestInit, type FetchOptions, parseApiResponse } from "@/lib/api-client";

const BACKEND_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL as string;


export async function serverApiFetch<T>(path: string, options: FetchOptions = {}): Promise<ApiResponse<T>> {
	const { headers, body } = buildRequestInit(options);

	const token = await getAccessToken();
	if (token) headers.Authorization = `Bearer ${token}`;

	const response = await fetch(`${BACKEND_BASE_URL}${path}`, {
		...options,
		headers,
		body,
		cache: options.cache ?? "no-store",
	});

	return parseApiResponse<T>(response);
}
