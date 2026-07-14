"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { NAV_ITEMS, hasAnyRole } from "@/config/navigation";
import { normalizedRoles, type SessionUser } from "@/lib/auth/session";

interface SidebarProps { user: SessionUser; collapsed: boolean; mobileOpen: boolean; onCollapse(): void; onMobileClose(): void }

export function Sidebar({ user, collapsed, mobileOpen, onCollapse, onMobileClose }: SidebarProps) {
  const pathname = usePathname();
  const roles = normalizedRoles(user.roles);
  const visibleItems = NAV_ITEMS.filter((item) => hasAnyRole(roles, item.roles));

  return (
    <aside className={`fixed inset-y-0 left-0 z-40 flex border-r bg-white transition-[width,transform] duration-200 ${collapsed ? "w-[76px]" : "w-[264px]"} ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`} style={{ borderColor: "var(--border)" }}>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className={`flex h-20 items-center border-b px-4 ${collapsed ? "justify-center" : "gap-3"}`}>
          <Image src="/hipermaxi-logo.png" alt="Hipermaxi" width={collapsed ? 48 : 64} height={48} className="h-12 w-auto object-contain" priority />
          {!collapsed && <div className="min-w-0"><p className="truncate font-semibold text-brand-blue">SCM Terminal</p><p className="eyebrow text-[10px]">Supply Chain</p></div>}
          <button className="ml-auto rounded-lg p-2 lg:hidden" onClick={onMobileClose} aria-label="Cerrar menú"><X size={20} /></button>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Navegación principal">
          {visibleItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = item.icon;
            return <Link key={item.href} title={collapsed ? item.label : undefined} onClick={onMobileClose} href={item.href} className={`relative flex h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition ${active ? "bg-brand-blue text-white" : "text-slate-600 hover:bg-slate-100 hover:text-brand-blue"}`}><Icon size={20} className="shrink-0" />{!collapsed && <span className="truncate">{item.label}</span>}{active && <span className="absolute -right-3 h-6 w-1 rounded-l bg-brand-orange" />}</Link>;
          })}
        </nav>
        <button onClick={onCollapse} className="m-3 hidden h-10 items-center justify-center gap-2 rounded-lg border text-sm text-slate-600 hover:bg-slate-50 lg:flex" aria-label={collapsed ? "Expandir menú" : "Contraer menú"}>{collapsed ? <ChevronRight size={18} /> : <><ChevronLeft size={18} /> Contraer</>}</button>
      </div>
    </aside>
  );
}
