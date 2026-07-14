export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly details?: unknown
  ) {
    super(message);
  }
}

const parseResponse = async <T>(response: Response): Promise<T> => {
  const body = await response.json().catch(() => null) as { data?: T; message?: string; error?: { message?: string } } | null;
  if (!response.ok) {
    const message = body?.message ?? body?.error?.message ?? "No se pudo completar la operación";
    throw new ApiError(message, response.status, body);
  }
  return (body && "data" in body ? body.data : body) as T;
};

export const apiClient = {
  async request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const response = await fetch(path, {
      ...init,
      headers: { "Content-Type": "application/json", ...init.headers },
      credentials: "same-origin"
    });
    if (response.status === 401 && typeof window !== "undefined") {
      window.location.assign(`/login?reason=expired&returnTo=${encodeURIComponent(window.location.pathname)}`);
    }
    return parseResponse<T>(response);
  },
  get<T>(path: string) { return this.request<T>(path); },
  post<T>(path: string, body: unknown) { return this.request<T>(path, { method: "POST", body: JSON.stringify(body) }); },
  patch<T>(path: string, body: unknown) { return this.request<T>(path, { method: "PATCH", body: JSON.stringify(body) }); },
  put<T>(path: string, body: unknown) { return this.request<T>(path, { method: "PUT", body: JSON.stringify(body) }); },
  delete<T>(path: string) { return this.request<T>(path, { method: "DELETE" }); }
};

export async function backendRequest<T>(path: string, token?: string, init: RequestInit = {}): Promise<T> {
  const baseUrl = process.env.BACKEND_URL ?? "http://localhost:3100/api";
  const response = await fetch(`${baseUrl}${path.startsWith("/") ? path : `/${path}`}`, {
    ...init,
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init.headers
    }
  });
  return parseResponse<T>(response);
}
