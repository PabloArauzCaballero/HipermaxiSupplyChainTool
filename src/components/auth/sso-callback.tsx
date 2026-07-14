"use client";

import { LoaderCircle } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { apiClient } from "@/lib/api-client";

export function SsoCallback() {
  const router = useRouter();
  const params = useSearchParams();
  const [message, setMessage] = useState("Validando identidad corporativa…");

  useEffect(() => {
    const fragment = new URLSearchParams(window.location.hash.slice(1));
    const accessToken = fragment.get("access_token");
    if (!accessToken) {
      setMessage("El proveedor de identidad no devolvió una sesión válida.");
      return;
    }
    apiClient.post("/api/auth/sso", { accessToken })
      .then(() => router.replace(params.get("returnTo") ?? "/dashboard"))
      .catch(() => setMessage("No fue posible validar la sesión. Vuelve a iniciar sesión."));
  }, [params, router]);

  return <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-brand-blue p-6 text-center text-white"><LoaderCircle className="animate-spin text-brand-orange" size={36} /><p>{message}</p></main>;
}
