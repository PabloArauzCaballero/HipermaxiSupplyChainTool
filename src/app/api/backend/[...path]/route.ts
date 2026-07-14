import { NextRequest, NextResponse } from "next/server";
import { backendRequest, ApiError } from "@/lib/api-client";
import { clearSessionCookie } from "@/lib/auth/cookies";
import { COOKIE_NAME } from "@/lib/auth/session";

async function proxy(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params;
  const token = request.cookies.get(COOKIE_NAME)?.value;
  const query = request.nextUrl.search;
  const body = ["GET", "HEAD"].includes(request.method) ? undefined : await request.text();

  try {
    const result = await backendRequest(`/${path.join("/")}${query}`, token, { method: request.method, body });
    return NextResponse.json({ data: result });
  } catch (error) {
    const status = error instanceof ApiError ? error.status : 500;
    const response = NextResponse.json({ message: error instanceof Error ? error.message : "Error de integración" }, { status });
    if (status === 401) clearSessionCookie(response);
    return response;
  }
}

export const GET = proxy;
export const POST = proxy;
export const PATCH = proxy;
export const PUT = proxy;
export const DELETE = proxy;
