"use client";

import { Bell, CheckCheck, MailOpen } from "lucide-react";
import { useState } from "react";
import { EmptyState, ErrorState, TableSkeleton } from "@/components/feedback/page-state";
import { StatusChip } from "@/components/data/status-chip";
import { isUnread, useNotifications } from "@/features/notifications/use-notifications";
import type { SessionUser } from "@/lib/auth/session";

type Filtro = "todas" | "no-leidas";

export function NotificationsScreen({ user }: { user: SessionUser }) {
  const { query, items, unreadCount, markRead, markAllRead } = useNotifications(user);
  const [filtro, setFiltro] = useState<Filtro>("todas");

  if (query.isLoading) return <TableSkeleton />;
  if (query.isError) return <ErrorState retry={() => query.refetch()} />;

  const visibles = filtro === "no-leidas" ? items.filter(isUnread) : items;

  return (
    <section>
      <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-brand-orange">Centro de avisos</p>
          <h1 className="mt-1 flex items-center gap-3 text-3xl font-semibold">
            <Bell className="text-brand-blue" />Notificaciones
            {unreadCount > 0 && (
              <span key={unreadCount} className="badge-pop grid h-7 min-w-7 place-items-center rounded-full bg-brand-orange px-2 text-xs font-bold text-white">
                {unreadCount}
              </span>
            )}
          </h1>
          <p className="mt-2 text-sm text-slate-600">Mensajes operativos vinculados a tu identidad. Se actualizan automáticamente.</p>
        </div>
        {unreadCount > 0 && (
          <button className="button-secondary" onClick={markAllRead} disabled={markRead.isPending}>
            <CheckCheck size={17} />Marcar todas como leídas
          </button>
        )}
      </header>

      <div className="mb-5 inline-flex rounded-lg border bg-white p-1" style={{ borderColor: "var(--border)" }} role="tablist">
        {([["todas", "Todas"], ["no-leidas", `No leídas${unreadCount ? ` (${unreadCount})` : ""}`]] as const).map(([value, label]) => (
          <button
            key={value}
            role="tab"
            aria-selected={filtro === value}
            className={`rounded-md px-4 py-1.5 text-sm font-semibold transition ${filtro === value ? "bg-brand-blue text-white" : "text-slate-600 hover:bg-slate-100"}`}
            onClick={() => setFiltro(value)}
          >
            {label}
          </button>
        ))}
      </div>

      {!visibles.length ? (
        <EmptyState
          title={filtro === "no-leidas" ? "Sin notificaciones pendientes" : "Tu bandeja está al día"}
          description="Las notificaciones operativas aparecerán aquí."
        />
      ) : (
        <div className="space-y-3">
          {visibles.map((item, index) => {
            const unread = isUnread(item);
            return (
              <article
                key={item.idNotificacion}
                className={`card notif-in flex gap-4 p-4 transition-all duration-300 ${unread ? "border-l-4 border-l-brand-orange bg-orange-50/30" : "opacity-80"}`}
                style={{ animationDelay: `${Math.min(index, 12) * 45}ms` }}
              >
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-colors duration-300 ${unread ? "bg-orange-100 text-brand-orange" : "bg-slate-100 text-slate-500"}`}>
                  <MailOpen size={20} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-semibold">{String(item.asunto ?? item.tipoEvento)}</h2>
                    <StatusChip value={item.estado} />
                  </div>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{item.mensaje}</p>
                  <p className="mono mt-2 text-[11px] text-slate-400">{new Date(item.fechaCreacion).toLocaleString("es-BO")}</p>
                </div>
                {unread && (
                  <button className="button-secondary shrink-0" disabled={markRead.isPending} onClick={() => markRead.mutate(item.idNotificacion)}>
                    <CheckCheck size={17} /><span className="hidden sm:inline">Marcar leída</span>
                  </button>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
