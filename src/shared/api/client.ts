import { ApiError } from "./ApiError";
import { BASE_URL } from "./config";

interface Envelope<T> {
  success: boolean;
  message?: string;
  data: T;
  error?: { code?: string };
}

const FALLBACK_MESSAGE = "Something went wrong. Please try again.";

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      ...options,
      headers: {
        Accept: "application/json",
        ...(options.body !== undefined ? { "Content-Type": "application/json" } : {}),
        ...options.headers,
      },
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") throw err;
    throw new ApiError("We could not reach SilenDot. Check your connection and try again.", 0);
  }

  let body: Envelope<T> | null = null;
  try {
    body = (await response.json()) as Envelope<T>;
  } catch {
    body = null;
  }

  if (!response.ok || !body?.success) {
    throw new ApiError(body?.message ?? FALLBACK_MESSAGE, response.status, body?.error?.code);
  }

  return body.data;
}

export const api = {
  get: <T>(path: string, options?: RequestInit) => request<T>(path, { ...options, method: "GET" }),
};
