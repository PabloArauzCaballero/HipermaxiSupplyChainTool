"use client";

import { useQuery } from "@tanstack/react-query";
import { Download, FileBarChart, RefreshCw, ShieldCheck } from "lucide-react";
import { ErrorState, TableSkeleton } from "@/components/feedback/page-state";
import { insightsService } from "@/services/insights-service";

const reportTypes = [
  { title: "Resumen operativo", description: "Compras, alertas, recepciones y operaciones bulk.", icon: FileBarChart },
  { title: "Rendimiento de proveedores", description: "Órdenes completadas y volumen gestionado.", icon: ShieldCheck }
];

export function ReportsScreen() {
  const query = useQuery({ queryKey: ["insights", "reports"], queryFn: insightsService.reports });
  if (query.isLoading) return <TableSkeleton />;
  if (query.isError || !query.data) return <ErrorState retry={() => query.refetch()} />;

  function download() {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([JSON.stringify(query.data, null, 2)], { type: "application/json" }));
    link.download = `reporte-scm-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  return <section><header className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="eyebrow text-brand-orange">Centro de reportes</p><h1 className="mt-1 text-3xl font-semibold">Reportes SCM</h1><p className="mt-2 text-sm text-slate-600">Cortes reproducibles generados desde los datos vigentes.</p></div><div className="flex gap-2"><button className="button-secondary" onClick={() => query.refetch()}><RefreshCw size={17} />Actualizar</button><button className="button-primary" onClick={download}><Download size={17} />Descargar JSON</button></div></header><div className="grid gap-4 md:grid-cols-2">{reportTypes.map(({ title, description, icon: Icon }) => <article key={title} className="card p-6"><span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-brand-blue"><Icon /></span><h2 className="mt-5 text-lg font-semibold">{title}</h2><p className="mt-1 text-sm text-slate-500">{description}</p><p className="mono mt-6 text-xs text-slate-500">Generado: {new Date(String(query.data.generatedAt)).toLocaleString("es-BO")}</p></article>)}</div><pre className="card mt-5 max-h-96 overflow-auto p-5 text-xs">{JSON.stringify(query.data, null, 2)}</pre></section>;
}
