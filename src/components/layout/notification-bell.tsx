"use client";

import { Bell, CheckCheck, Inbox, MailOpen } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { isUnread, useNotifications } from "@/features/notifications/use-notifications";
import type { SessionUser } from "@/lib/auth/session";

const PANEL_ITEMS = 10;

/**
 * Campana del topbar sincronizada con la bandeja real: contador de no leídas,
 * sacudida de campana cuando llegan avisos nuevos y panel con las últimas 10.
 * Comparte cache con NotificationsScreen vía useNotifications.
 */
export function NotificationBell({ user }: { user: SessionUser }) {
  const router = useRouter();
  const { items, unreadCount, markRead, markAllRead } = useNotifications(user);
  const [open, setOpen] = useState(false);
  const [ringing, setRinging] = useState(false);
  const previousUnread = useRef(unreadCount);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (unreadCount > previousUnread.current) {
      setRinging(true);
      const timer = setTimeout(() => setRinging(false), 1000);
      previousUnread.current = unreadCount;
      return () => clearTimeout(timer);
    }
    previousUnread.current = unreadCount;
  }, [unreadCount]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open]);

  const recientes = items.slice(0, PANEL_ITEMS);

  return (
    <div className="relative" ref={containerRef}>
      <button
        className="relative rounded-lg p-2 text-slate-600 transition hover:bg-slate-100"
        onClick={() => setOpen((value) => !value)}
        aria-label={unreadCount > 0 ? `Notificaciones: ${unreadCount} sin leer` : "Notificaciones"}
        aria-expanded={open}
      >
        <span className={ringing ? "bell-ring inline-flex" : "inline-flex"}><Bell size={20} /></span>
        {unreadCount > 0 && (
          <span key={unreadCount} className="badge-pop absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-brand-orange px-1 text-[10px] font-bold text-white ring-2 ring-white">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="panel-in absolute right-0 top-12 z-40 w-[380px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border bg-white shadow-xl" style={{ borderColor: "var(--border)" }} role="dialog" aria-label="Panel de notificaciones">
          <header className="flex items-center justify-between border-b px-4 py-3" style={{ borderColor: "var(--border)" }}>
            <b className="text-sm">Notificaciones</b>
            {unreadCount > 0 && (
              <button className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue transition hover:opacity-70" onClick={markAllRead} disabled={markRead.isPending}>
                <CheckCheck size={14} />Marcar todas leídas
              </button>
            )}
          </header>

          <div className="max-h-[420px] overflow-y-auto">
            {!recientes.length ? (
              <div className="grid place-items-center gap-2 px-4 py-10 text-center text-sm text-slate-500">
                <Inbox className="text-slate-300" size={28} />
                Tu bandeja está al día
              </div>
            ) : (
              recientes.map((item, index) => {
                const unread = isUnread(item);
                return (
                  <button
                    key={item.idNotificacion}
                    className={`notif-in flex w-full gap-3 border-b px-4 py-3 text-left transition hover:bg-slate-50 ${unread ? "bg-orange-50/40" : "opacity-75"}`}
                    style={{ borderColor: "var(--border)", animationDelay: `${index * 40}ms` }}
                    onClick={() => unread && markRead.mutate(item.idNotificacion)}
                    title={unread ? "Marcar como leída" : undefined}
                  >
                    <span className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg ${unread ? "bg-orange-100 text-brand-orange" : "bg-slate-100 text-slate-400"}`}>
                      <MailOpen size={15} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <b className="truncate text-xs">{item.asunto ?? item.tipoEvento}</b>
                        {unread && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange" />}
                      </span>
                      <span className="mt-0.5 line-clamp-2 block text-xs leading-5 text-slate-600">{item.mensaje}</span>
                      <span className="mono mt-1 block text-[10px] text-slate-400">{new Date(item.fechaCreacion).toLocaleString("es-BO")}</span>
                    </span>
                  </button>
                );
              })
            )}
          </div>

          <footer className="border-t px-4 py-2.5" style={{ borderColor: "var(--border)" }}>
            <button
              className="w-full text-center text-xs font-semibold text-brand-blue transition hover:opacity-70"
              onClick={() => { setOpen(false); router.push("/notificaciones"); }}
            >
              Ver todas las notificaciones
            </button>
          </footer>
        </div>
      )}
    </div>
  );
}
