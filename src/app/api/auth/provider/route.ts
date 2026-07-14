import { NextRequest, NextResponse } from "next/server";
import { backendRequest, ApiError } from "@/lib/api-client";
import { setSessionCookie } from "@/lib/auth/cookies";

interface LoginResponse { accessToken: string; debeCambiarPassword: boolean; usuario: unknown }

export async function POST(request: NextRequest) {
  try {
    const credentials = await request.json();
    const result = await backendRequest<LoginResponse>("/auth-externo/login", undefined, {
      method: "POST",
      body: JSON.stringify(credentials)
    });
    const response = NextResponse.json({ data: { debeCambiarPassword: result.debeCambiarPassword, usuario: result.usuario } });
    setSessionCookie(response, result.accessToken);
    return response;
  } catch (error) {
    const status = error instanceof ApiError ? error.status : 500;
    return NextResponse.json({ message: "Usuario o contraseña incorrectos" }, { status });
  }
}
