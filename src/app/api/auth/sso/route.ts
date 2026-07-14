import { NextRequest, NextResponse } from "next/server";
import { backendRequest, ApiError } from "@/lib/api-client";
import { setSessionCookie } from "@/lib/auth/cookies";

export async function POST(request: NextRequest) {
  try {
    const { accessToken } = await request.json() as { accessToken?: string };
    if (!accessToken) return NextResponse.json({ message: "Token requerido" }, { status: 400 });
    await backendRequest("/session", accessToken);
    const response = NextResponse.json({ data: { authenticated: true } });
    setSessionCookie(response, accessToken);
    return response;
  } catch (error) {
    const status = error instanceof ApiError ? error.status : 401;
    return NextResponse.json({ message: "Sesión interna inválida" }, { status });
  }
}
