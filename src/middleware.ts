import { NextRequest, NextResponse } from "next/server";
import { COOKIE_NAME, decodeSession } from "@/lib/auth/session";
import { isAllowedPath } from "@/lib/auth/route-access";

const PUBLIC = ["/login", "/login-proveedor", "/auth/callback"];

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (PUBLIC.some((route) => path.startsWith(route))) return NextResponse.next();

  const token = request.cookies.get(COOKIE_NAME)?.value;
  const user = decodeSession(token);
  if (!user) {
    const login = new URL("/login", request.url);
    login.searchParams.set("returnTo", `${path}${request.nextUrl.search}`);
    const response = NextResponse.redirect(login);
    response.cookies.delete(COOKIE_NAME);
    return response;
  }

  if (!isAllowedPath(path, user.roles)) {
    return NextResponse.redirect(new URL("/sin-permiso", request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/((?!api|_next/static|_next/image|favicon.ico|hipermaxi-logo.png).*)"] };
