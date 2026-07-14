"use client";

import { useState } from "react";
import type { SessionUser } from "@/lib/auth/session";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";

export function AppShell({ user, children }: { user: SessionUser; children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Sidebar user={user} collapsed={collapsed} mobileOpen={mobileOpen} onCollapse={() => setCollapsed(!collapsed)} onMobileClose={() => setMobileOpen(false)} />
      {mobileOpen && <button className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden" onClick={() => setMobileOpen(false)} aria-label="Cerrar menú" />}
      <div className={`transition-[padding] duration-200 ${collapsed ? "lg:pl-[76px]" : "lg:pl-[264px]"}`}>
        <Topbar user={user} onMenu={() => setMobileOpen(true)} />
        <main className="mx-auto max-w-[1680px] p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
