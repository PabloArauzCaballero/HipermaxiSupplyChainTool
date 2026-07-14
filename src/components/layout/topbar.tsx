"use client";

import { LogOut, Menu, Plus, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent } from "react";
import { NotificationBell } from "@/components/layout/notification-bell";
import { apiClient } from "@/lib/api-client";
import { normalizedRoles, type SessionUser } from "@/lib/auth/session";

interface TopbarProps { user: SessionUser; onMenu(): void }

export function Topbar({ user, onMenu }: TopbarProps) {
  const router = useRouter();
  const roles = normalizedRoles(user.roles);
  const initials = (user.nombreCompleto ?? "Usuario").split(" ").slice(0, 2).map((word) => word[0]).join("");
  const canCreateOrder = roles.some((role) => ["ADMIN", "COMPRAS"].includes(role));
  const isInternal = !roles.some((role) => ["PROVEEDOR_EXTERNO_VENDEDOR", "PICKER_EXTERNO"].includes(role));

  async function logout() {
    await apiClient.post("/api/auth/logout", {});
    router.replace("/login");
    router.refresh();
  }

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("q");
    if (value) router.push(`/compras/ordenes-compra?q=${encodeURIComponent(String(value))}`);
  }

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center gap-3 border-b bg-white/95 px-4 backdrop-blur lg:px-7" style={{ borderColor: "var(--border)" }}>
      <button onClick={onMenu} className="rounded-lg p-2 hover:bg-slate-100 lg:hidden" aria-label="Abrir menú"><Menu /></button>
      <div className="hidden sm:block"><p className="eyebrow text-brand-blue">Hipermaxi</p><b className="text-sm">Centro de operaciones</b></div>
      {isInternal ? <form className="relative ml-auto hidden w-full max-w-sm md:block" onSubmit={search}><Search className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" /><input name="q" className="field pl-10" placeholder="Buscar orden, SKU o proveedor…" aria-label="Buscar" /></form> : <span className="ml-auto" />}
      {isInternal && <NotificationBell user={user} />}
      {canCreateOrder && <button className="button-primary hidden sm:inline-flex" onClick={() => router.push("/compras/ordenes-compra/nueva")}><Plus size={18} />Nueva orden</button>}
      <div className="flex items-center gap-2 border-l pl-3">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-blue text-xs font-bold text-white">{initials}</span>
        <div className="hidden xl:block"><p className="max-w-40 truncate text-sm font-semibold">{user.nombreCompleto ?? "Usuario"}</p><p className="max-w-40 truncate text-[10px] uppercase tracking-wider text-slate-500">{user.roles.join(" · ")}</p></div>
        <button onClick={logout} className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-700" aria-label="Cerrar sesión"><LogOut size={18} /></button>
      </div>
    </header>
  );
}
