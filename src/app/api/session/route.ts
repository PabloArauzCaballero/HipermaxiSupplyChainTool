import { NextRequest, NextResponse } from "next/server";
import { backendRequest, ApiError } from "@/lib/api-client";
import { COOKIE_NAME } from "@/lib/auth/session";
import { clearSessionCookie } from "@/lib/auth/cookies";

export async function GET(request: NextRequest) {
  const token = request.cookies.get(COOKIE_NAME)?.value;
  try {
    const session = await backendRequest("/session", token);
    return NextResponse.json({ data: session });
  } catch (error) {
    const response = NextResponse.json({ message: "Sesión expirada" }, { status: error instanceof ApiError ? error.status : 401 });
    clearSessionCookie(response);
    return response;
  }
}
