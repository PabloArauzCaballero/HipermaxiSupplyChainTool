"use client";

import Link from "next/link";
import { Eye, EyeOff, LoaderCircle, LockKeyhole, UserRound } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";
import { apiClient, ApiError } from "@/lib/api-client";
import { LoginBrand } from "./login-brand";

export function ProviderLoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setLoading(true);
    setError("");
    try {
      const result = await apiClient.post<{ debeCambiarPassword: boolean; usuario: { rol: string } }>("/api/auth/provider", {
        usuario: form.get("usuario"), password: form.get("password")
      });
      const portalHome = result.usuario.rol === "PROVEEDOR_EXTERNO_VENDEDOR" ? "/portal/avisos-despacho" : "/portal";
      router.replace(result.debeCambiarPassword ? "/cambiar-password" : (params.get("returnTo") ?? portalHome));
      router.refresh();
    } catch (reason) {
      setError(reason instanceof ApiError ? reason.message : "No fue posible iniciar sesión");
    } finally { setLoading(false); }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-blue p-5">
      <div className="w-full max-w-md">
        <LoginBrand />
        <form onSubmit={submit} className="rounded-2xl bg-white p-7 shadow-float">
          <p className="eyebrow text-brand-orange">Portal de proveedores</p>
          <h2 className="mt-2 text-2xl font-semibold">Ingresa a tu cuenta</h2>
          <p className="mt-1 text-sm text-slate-500">Consulta y confirma tus avisos de despacho.</p>
          {error && <div role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</div>}
          <label className="mt-6 block text-sm font-medium">Usuario</label>
          <div className="relative mt-2"><UserRound className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" /><input className="field pl-10" name="usuario" autoComplete="username" required /></div>
          <label className="mt-4 block text-sm font-medium">Contraseña</label>
          <div className="relative mt-2"><LockKeyhole className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" /><input className="field px-10" name="password" type={visible ? "text" : "password"} autoComplete="current-password" required /><button type="button" aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"} className="absolute right-2 top-1.5 rounded-md p-1.5 text-slate-500 hover:bg-slate-100" onClick={() => setVisible(!visible)}>{visible ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>
          <button className="button-primary mt-6 w-full" disabled={loading}>{loading ? <><LoaderCircle className="animate-spin" size={18} />Ingresando…</> : "Ingresar"}</button>
          <Link href="/login" className="mt-5 block text-center text-sm font-medium text-brand-blue hover:underline">Volver a tipos de acceso</Link>
        </form>
      </div>
    </main>
  );
}
