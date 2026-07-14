"use client";

import { useQuery } from "@tanstack/react-query";
import { AlertTriangle, Boxes, PackageCheck, ShoppingCart, Warehouse } from "lucide-react";
import Link from "next/link";
import { StatusChip } from "@/components/data/status-chip";
import { ErrorState, TableSkeleton } from "@/components/feedback/page-state";
import { insightsService } from "@/services/insights-service";
import { MetricCard } from "./metric-card";

export function DashboardScreen() {
  const query = useQuery({ queryKey: ["insights", "dashboard"], queryFn: insightsService.dashboard, refetchInterval: 60_000 });
  if (query.isLoading) return <><div className="mb-6 skeleton h-20 rounded-xl" /><TableSkeleton /></>;
  if (query.isError || !query.data) return <ErrorState retry={() => query.refetch()} />;
  const { summary, orders } = query.data;
  return <section><header className="mb-7"><p className="eyebrow text-brand-orange">Vista en tiempo real</p><h1 className="mt-1 text-3xl font-semibold">Resumen operativo</h1><p className="mt-2 text-sm text-slate-600">Indicadores prioritarios de compras, inventario y planificación.</p></header><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5"><MetricCard label="OC en borrador" value={summary.ordenesBorrador} icon={ShoppingCart} /><MetricCard label="Alertas activas" value={summary.alertasActivas} icon={AlertTriangle} alert={summary.alertasActivas > 0} /><MetricCard label="Recepciones hoy" value={summary.recepcionesHoy} icon={PackageCheck} /><MetricCard label="Operaciones bulk" value={summary.operacionesBulk} icon={Boxes} /><MetricCard label="Unidades disponibles" value={summary.unidadesDisponibles} icon={Warehouse} /></div><div className="card mt-6 overflow-hidden"><header className="flex items-center justify-between border-b p-5"><div><p className="eyebrow">Actividad reciente</p><h2 className="mt-1 text-xl font-semibold">Últimas órdenes de compra</h2></div><Link href="/compras/ordenes-compra" className="text-sm font-semibold text-brand-blue hover:text-brand-orange">Ver todas →</Link></header><div className="overflow-x-auto"><table className="w-full min-w-[760px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500"><tr><th className="p-4">Orden</th><th>Proveedor</th><th>Sucursal</th><th>Entrega</th><th>Monto</th><th>Estado</th></tr></thead><tbody>{orders.map((order) => <tr key={String(order.id)} className="border-t hover:bg-blue-50/40"><td className="mono p-4 text-xs">{String(order.numeroOrden)}</td><td>{String(order.proveedor)}</td><td>{String(order.sucursal)}</td><td>{String(order.fecha ?? "—")}</td><td className="mono">{new Intl.NumberFormat("es-BO", { style: "currency", currency: "BOB" }).format(Number(order.monto))}</td><td><StatusChip value={order.estado} /></td></tr>)}</tbody></table></div></div></section>;
}
