"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { BellRing, LoaderCircle, Save } from "lucide-react";
import { FormEvent } from "react";
import { toast } from "sonner";
import { ErrorState, TableSkeleton } from "@/components/feedback/page-state";
import { apiClient } from "@/lib/api-client";

interface Preferences { webHabilitada: boolean; emailHabilitado: boolean; compras: boolean; inventario: boolean; planificacion: boolean; resumenDiario: boolean }

const options: Array<[keyof Preferences, string, string]> = [
  ["webHabilitada", "Notificaciones web", "Avisos dentro del centro de operaciones."],
  ["emailHabilitado", "Correo electrónico", "Mensajes relevantes enviados al correo corporativo."],
  ["compras", "Eventos de compras", "Órdenes, cancelaciones y confirmaciones."],
  ["inventario", "Eventos de inventario", "Recepciones, stock y alertas."],
  ["planificacion", "Eventos de planificación", "Operaciones bulk y parámetros."],
  ["resumenDiario", "Resumen diario", "Consolidado de actividad al finalizar el día."]
];

export function PreferencesScreen() {
  const client = useQueryClient();
  const queryKey = ["notification-preferences"];
  const query = useQuery({ queryKey, queryFn: () => apiClient.get<Preferences>("/api/backend/notificaciones-preferencias/me") });
  const mutation = useMutation({ mutationFn: (data: Preferences) => apiClient.put<Preferences>("/api/backend/notificaciones-preferencias/me", data), onSuccess: (data) => { client.setQueryData(queryKey, data); toast.success("Preferencias guardadas"); }, onError: (error) => toast.error(error.message) });
  if (query.isLoading) return <TableSkeleton />;
  if (query.isError || !query.data) return <ErrorState retry={() => query.refetch()} />;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    mutation.mutate(Object.fromEntries(options.map(([key]) => [key, form.get(key) === "on"])) as unknown as Preferences);
  }

  return <section className="mx-auto max-w-3xl"><header className="mb-7"><p className="eyebrow text-brand-orange">Configuración personal</p><h1 className="mt-1 flex items-center gap-3 text-3xl font-semibold"><BellRing className="text-brand-blue" />Preferencias de notificación</h1><p className="mt-2 text-sm text-slate-600">Controla qué eventos quieres recibir y por qué canal.</p></header><form onSubmit={submit} className="card overflow-hidden"><div className="divide-y">{options.map(([key, title, description]) => <label key={key} className="flex cursor-pointer items-center gap-4 p-5 hover:bg-blue-50/30"><span className="min-w-0 flex-1"><b className="block text-sm">{title}</b><small className="text-slate-500">{description}</small></span><input name={key} type="checkbox" defaultChecked={query.data[key]} className="h-5 w-5 accent-brand-orange" /></label>)}</div><footer className="flex justify-end border-t bg-slate-50 p-5"><button className="button-primary" disabled={mutation.isPending}>{mutation.isPending ? <LoaderCircle className="animate-spin" size={18} /> : <Save size={18} />}Guardar preferencias</button></footer></form></section>;
}
