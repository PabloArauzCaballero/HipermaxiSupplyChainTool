import { backendRequest } from "@/lib/api-client";
import type { SessionUser } from "./session";

interface SessionResponse { authenticated: boolean; user: SessionUser | null }

export async function verifySession(token?: string): Promise<SessionUser | null> {
  if (!token) return null;
  try {
    const session = await backendRequest<SessionResponse>("/session", token);
    return session.authenticated ? session.user : null;
  } catch {
    return null;
  }
}
