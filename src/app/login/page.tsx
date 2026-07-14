import { Suspense } from "react";
import { AuthLoading } from "@/components/auth/auth-loading";
import { LoginChoice } from "@/components/auth/login-choice";

export default function LoginPage() {
  return <Suspense fallback={<AuthLoading />}><LoginChoice /></Suspense>;
}
