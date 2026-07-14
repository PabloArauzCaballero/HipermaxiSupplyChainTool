import { Suspense } from "react";
import { AuthLoading } from "@/components/auth/auth-loading";
import { ProviderLoginForm } from "@/components/auth/provider-login-form";

export default function ProviderLoginPage() {
  return <Suspense fallback={<AuthLoading message="Preparando portal de proveedores…" />}><ProviderLoginForm /></Suspense>;
}
