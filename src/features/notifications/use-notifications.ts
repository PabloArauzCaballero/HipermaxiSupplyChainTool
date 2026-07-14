"use client";

import { useEffect, useRef } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { apiClient } from "@/lib/api-client";
import type { SessionUser } from "@/lib/auth/session";

export interface WebNotification {
  idNotificacion: string;
  tipoEvento: string;
  asunto?: string;
  mensaje: string;
  estado: string;
  fechaCreacion: string;
  referenciaOrigen?: string;
}

const POLL_INTERVAL_MS = 20_000;
const MAX_TOASTS_POR_LOTE = 3;

export const isUnread = (item: WebNotification) => item.estado !== "LEIDA" && item.estado !== "ARCHIVADA";

/**
 * Fuente única de la bandeja web del empleado: la campana del topbar y la
 * pantalla de notificaciones comparten la misma query key, así el contador,
 * el panel y la bandeja siempre muestran lo mismo. Sincronización:
 * - polling cada 20s + refetch al volver el foco a la pestaña;
 * - marca de leída optimista (la UI cambia al instante y se revierte si falla);
 * - toast de llegada con id = idNotificacion, de modo que aunque el hook viva
 *   en varios componentes a la vez, sonner deduplica y solo se ve un toast.
 */
export function useNotifications(user: SessionUser) {
  const queryClient = useQueryClient();
  const queryKey = ["notifications", user.idEmpleado];
  const knownIds = useRef<Set<string> | null>(null);

  const query = useQuery({
    queryKey,
    queryFn: () => apiClient.get<WebNotification[]>(`/api/backend/notificaciones-web/empleados/${user.idEmpleado}?limit=100`),
    refetchInterval: POLL_INTERVAL_MS,
    refetchOnWindowFocus: true
  });

  useEffect(() => {
    const items = query.data;
    if (!items) return;

    if (knownIds.current === null) {
      // Primera carga: registrar lo existente sin disparar toasts.
      knownIds.current = new Set(items.map((item) => item.idNotificacion));
      return;
    }

    const nuevas = items.filter((item) => !knownIds.current?.has(item.idNotificacion) && isUnread(item));
    nuevas.slice(0, MAX_TOASTS_POR_LOTE).forEach((item) => {
      toast.info(item.asunto ?? "Nueva notificación", {
        id: item.idNotificacion,
        description: item.mensaje,
        duration: 6000
      });
    });
    if (nuevas.length > MAX_TOASTS_POR_LOTE) {
      toast.info(`Y ${nuevas.length - MAX_TOASTS_POR_LOTE} notificaciones más`, {
        id: `lote-${nuevas[MAX_TOASTS_POR_LOTE].idNotificacion}`,
        description: "Abre la bandeja para ver todas.",
        duration: 6000
      });
    }
    items.forEach((item) => knownIds.current?.add(item.idNotificacion));
  }, [query.data]);

  const markRead = useMutation({
    mutationFn: (idNotificacion: string) => apiClient.patch(`/api/backend/notificaciones-web/${idNotificacion}/leida`, {}),
    onMutate: async (idNotificacion) => {
      await queryClient.cancelQueries({ queryKey });
      const previous = queryClient.getQueryData<WebNotification[]>(queryKey);
      queryClient.setQueryData<WebNotification[]>(queryKey, (old) =>
        old?.map((item) => (item.idNotificacion === idNotificacion ? { ...item, estado: "LEIDA" } : item))
      );
      return { previous };
    },
    onError: (error, _id, context) => {
      if (context?.previous) queryClient.setQueryData(queryKey, context.previous);
      toast.error(error.message);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey })
  });

  const items = query.data ?? [];
  const unread = items.filter(isUnread);

  const markAllRead = () => {
    unread.forEach((item) => markRead.mutate(item.idNotificacion));
  };

  return { query, items, unread, unreadCount: unread.length, markRead, markAllRead };
}
