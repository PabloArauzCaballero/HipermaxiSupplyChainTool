"use client";

import { useQuery } from "@tanstack/react-query";
import { Building2, CalendarDays, Mail, MapPin, Package, Phone, Users } from "lucide-react";
import { StatusChip } from "@/components/data/status-chip";
import { ErrorState, TableSkeleton } from "@/components/feedback/page-state";
import { apiClient } from "@/lib/api-client";

interface SupplierDetail { nombre: string; nit: string; estado: string; contactos?: Record<string, unknown>[]; productos?: Record<string, unknown>[]; calendarioEntregas?: Record<string, unknown>[] }

export function SupplierDetailScreen({ id }: { id: string }) {
  const query = useQuery({ queryKey: ["supplier", id], queryFn: () => apiClient.get<SupplierDetail>(`/api/backend/proveedores/proveedores/${id}/ficha`) });
  if (query.isLoading) return <TableSkeleton />;
  if (query.isError || !query.data) return <ErrorState retry={() => query.refetch()} />;
  const supplier = query.data;
  return <section><header className="card mb-6 flex flex-col gap-5 p-6 sm:flex-row sm:items-center"><span className="grid h-16 w-16 place-items-center rounded-xl bg-blue-50 text-brand-blue"><Building2 size={32} /></span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-3"><h1 className="text-3xl font-semibold">{supplier.nombre}</h1><StatusChip value={supplier.estado} /></div><div className="mt-2 flex flex-wrap gap-5 text-sm text-slate-600"><span className="mono">NIT: {supplier.nit}</span><span className="inline-flex items-center gap-1"><MapPin size={16} />Proveedor registrado</span></div></div></header><div className="grid gap-5 xl:grid-cols-2"><DetailCard title="Directorio operativo" icon={Users}>{supplier.contactos?.map((contact) => <div key={String(contact.idContactoProveedor)} className="flex items-center gap-3 border-b py-3 last:border-0"><span className="grid h-9 w-9 place-items-center rounded-lg bg-slate-100 text-xs font-semibold">{String(contact.nombreCompleto).split(" ").map((part) => part[0]).slice(0, 2)}</span><div className="min-w-0 flex-1"><b className="text-sm">{String(contact.nombreCompleto)}</b><p className="text-xs text-slate-500">{String(contact.tipoContacto)}</p></div><div className="hidden text-right text-xs text-slate-500 sm:block"><p><Phone className="inline" size={13} /> {String(contact.telefono ?? "—")}</p><p><Mail className="inline" size={13} /> {String(contact.email ?? "—")}</p></div></div>)}</DetailCard><DetailCard title="Productos suministrados" icon={Package}>{supplier.productos?.map((item) => { const product = item.producto as Record<string, unknown> | undefined; return <div key={String(item.idProveedorProducto)} className="flex items-center justify-between border-b py-3 last:border-0"><div><b className="text-sm">{String(product?.nombre ?? item.idProducto)}</b><p className="mono text-xs text-slate-500">{String(product?.sku ?? item.skuProveedor ?? "—")}</p></div><span className="mono text-xs">Bs {Number(item.costoActual).toLocaleString("es-BO")}</span></div>; })}</DetailCard><div className="xl:col-span-2"><DetailCard title="Calendario de entrega" icon={CalendarDays}>{supplier.calendarioEntregas?.map((item) => { const branch = item.sucursal as Record<string, unknown> | undefined; return <div key={String(item.idCalendarioEntrega)} className="grid gap-2 border-b py-3 text-sm last:border-0 sm:grid-cols-4"><b>{String(branch?.nombre ?? item.idSucursal)}</b><span>{String(item.diaSemana)}</span><span className="mono">{String(item.horaEsperada)}</span><span>{String(item.frecuencia)}</span></div>; })}</DetailCard></div></div></section>;
}

function DetailCard({ title, icon: Icon, children }: { title: string; icon: typeof Users; children: React.ReactNode }) {
  return <article className="card p-5"><header className="mb-2 flex items-center gap-2 border-b pb-4"><Icon className="text-brand-orange" size={20} /><h2 className="font-semibold">{title}</h2></header>{children}</article>;
}
