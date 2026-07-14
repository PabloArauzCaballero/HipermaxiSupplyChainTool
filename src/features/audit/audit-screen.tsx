"use client";

import { useQuery } from "@tanstack/react-query";
import { ShieldCheck } from "lucide-react";
import { EmptyState, ErrorState, TableSkeleton } from "@/components/feedback/page-state";
import { insightsService } from "@/services/insights-service";

export function AuditScreen() {
  const query = useQuery({ queryKey: ["insights", "audit"], queryFn: insightsService.audit });
  if (query.isLoading) return <TableSkeleton />;
  if (query.isError) return <ErrorState retry={() => query.refetch()} />;
  const rows = query.data ?? [];
  return <section><header className="mb-7"><p className="eyebrow text-brand-orange">Gobierno y control</p><h1 className="mt-1 flex items-center gap-3 text-3xl font-semibold"><ShieldCheck className="text-brand-blue" />Auditoría</h1><p className="mt-2 text-sm text-slate-600">Últimas acciones de negocio registradas por el backend.</p></header>{!rows.length ? <EmptyState title="Sin eventos de auditoría" description="Los eventos aparecerán cuando se registren operaciones auditables." /> : <div className="card overflow-x-auto"><table className="w-full min-w-[760px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="p-4">Fecha</th><th>Servicio</th><th>Entidad</th><th>Acción</th><th>Empleado</th></tr></thead><tbody>{rows.map((row) => <tr key={String(row.id)} className="border-t"><td className="mono p-4 text-xs">{new Date(String(row.fecha)).toLocaleString("es-BO")}</td><td>{String(row.servicio)}</td><td>{String(row.entidad)}</td><td><span className="rounded-full bg-blue-50 px-2 py-1 text-xs font-semibold text-brand-blue">{String(row.accion)}</span></td><td className="mono text-xs">{String(row.idEmpleado ?? "Sistema")}</td></tr>)}</tbody></table></div>}</section>;
}
