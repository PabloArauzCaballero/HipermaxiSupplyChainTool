import { Suspense } from "react";
import { AuthLoading } from "@/components/auth/auth-loading";
import { SsoCallback } from "@/components/auth/sso-callback";

export default function CallbackPage() {
  return <Suspense fallback={<AuthLoading message="Validando identidad corporativa…" />}><SsoCallback /></Suspense>;
}
