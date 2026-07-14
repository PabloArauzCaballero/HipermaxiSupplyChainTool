"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import type { SessionUser } from "@/lib/auth/session";

interface SessionResponse { authenticated: boolean; user: SessionUser }

export const useSession = (initialUser?: SessionUser) => useQuery({
  queryKey: ["session"],
  queryFn: () => apiClient.get<SessionResponse>("/api/session"),
  initialData: initialUser ? { authenticated: true, user: initialUser } : undefined,
  staleTime: 60_000
});
