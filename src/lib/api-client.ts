export interface ApiResponse<T> {
	success: boolean;
	message: string;
	data: T;
	meta?: { page: number; limit: number; total: number; totalPages: number };
}

export class ApiError extends Error {
	constructor(
		message: string,
		public statusCode: number,
	) {
		super(message);
		this.name = "ApiError";
	}
}

export type FetchOptions = Omit<RequestInit, "body"> & {
	body?: unknown;
	
	isFormData?: boolean;
};

export function buildRequestInit(options: FetchOptions): { headers: Record<string, string>; body?: BodyInit } {
	const headers: Record<string, string> = {
		...(options.headers as Record<string, string>),
	};

	if (options.isFormData) {
		return { headers, body: options.body as FormData };
	}
	if (options.body !== undefined) {
		headers["Content-Type"] = "application/json";
		return { headers, body: JSON.stringify(options.body) };
	}
	return { headers };
}

export async function parseApiResponse<T>(response: Response): Promise<ApiResponse<T>> {
	const result = (await response.json().catch(() => ({}))) as ApiResponse<T>;
	if (!response.ok || !result.success) {
		throw new ApiError(result.message || "Something went wrong", response.status);
	}
	return result;
}

export async function apiFetch<T>(path: string, options: FetchOptions = {}): Promise<ApiResponse<T>> {
	const { headers, body } = buildRequestInit(options);

	const response = await fetch(`/api/proxy${path}`, {
		...options,
		headers,
		body,
		cache: options.cache ?? "no-store",
	});

	return parseApiResponse<T>(response);
}
