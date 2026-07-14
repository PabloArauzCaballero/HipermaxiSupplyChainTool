"use client";

import Link from "next/link";
import { ArrowRight, Building2, Truck } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { LoginBrand } from "./login-brand";

export function LoginChoice() {
  const params = useSearchParams();
  const requestedReturnTo = params.get("returnTo");
  const returnTo = requestedReturnTo ?? "/dashboard";
  const reason = params.get("reason");
  const ssoUrl = process.env.NEXT_PUBLIC_EMPLOYEE_SSO_URL;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;
  const callback = appUrl ? `${appUrl}/auth/callback?returnTo=${encodeURIComponent(returnTo)}` : undefined;
  const employeeUrl = ssoUrl && callback ? `${ssoUrl}?redirect_uri=${encodeURIComponent(callback)}` : undefined;
  const providerHref = requestedReturnTo?.startsWith("/portal")
    ? `/login-proveedor?returnTo=${encodeURIComponent(requestedReturnTo)}`
    : "/login-proveedor";

  return (
    <main className="grid min-h-screen lg:grid-cols-[1.08fr_.92fr]">
      <section className="relative hidden overflow-hidden bg-brand-blue p-12 lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-28 -top-24 h-96 w-96 rounded-full border-[60px] border-white/5" />
        <LoginBrand />
        <div className="max-w-xl">
          <p className="text-4xl font-semibold leading-tight text-white">Decisiones operativas claras, desde la orden hasta la góndola.</p>
          <div className="mt-8 h-1 w-24 bg-brand-orange" />
        </div>
        <p className="text-xs uppercase tracking-[.18em] text-blue-200">Plataforma interna protegida</p>
      </section>

      <section className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <div className="mb-9 lg:hidden"><LoginBrand /></div>
          <p className="eyebrow text-brand-blue">Acceso seguro</p>
          <h2 className="mt-2 text-3xl font-semibold">¿Cómo ingresarás?</h2>
          <p className="mt-2 text-sm text-slate-600">Selecciona el tipo de cuenta asignada a tu operación.</p>
          {reason === "expired" && <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">Tu sesión venció. Vuelve a ingresar para continuar.</p>}

          <div className="mt-7 space-y-3">
            {employeeUrl ? (
              <a className="group card flex items-center gap-4 p-4 transition hover:-translate-y-0.5 hover:border-brand-blue hover:shadow-float" href={employeeUrl}>
                <span className="rounded-xl bg-brand-blue p-3 text-white"><Building2 /></span>
                <span className="flex-1"><b className="block">Personal Hipermaxi</b><small className="text-slate-500">Acceso con identidad corporativa</small></span>
                <ArrowRight className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-brand-orange" />
              </a>
            ) : (
              <div className="card p-4 text-sm text-slate-600">Configura <code>NEXT_PUBLIC_EMPLOYEE_SSO_URL</code> y <code>NEXT_PUBLIC_APP_URL</code> para habilitar el acceso interno.</div>
            )}
            <Link className="group card flex items-center gap-4 p-4 transition hover:-translate-y-0.5 hover:border-brand-orange hover:shadow-float" href={providerHref}>
              <span className="rounded-xl bg-orange-100 p-3 text-brand-orange"><Truck /></span>
              <span className="flex-1"><b className="block">Proveedor</b><small className="text-slate-500">Vendedores y reponedores externos</small></span>
              <ArrowRight className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-brand-orange" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
