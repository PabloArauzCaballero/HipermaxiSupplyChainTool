"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Download, Plus, Search } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState, ErrorState, TableSkeleton } from "@/components/feedback/page-state";
import { ConfirmDialog } from "@/components/feedback/confirm-dialog";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { resourceService } from "@/services/resource-service";
import type { ResourceDefinition } from "./resource-types";
import { ResourceForm } from "./resource-form";
import { ResourceTable } from "./resource-table";

export function ResourceScreen({ definition }: { definition: ResourceDefinition }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState(searchParams.get("q") ?? "");
  const [editing, setEditing] = useState<Record<string, unknown> | null>();
  const [deleting, setDeleting] = useState<Record<string, unknown> | null>(null);
  const debouncedSearch = useDebouncedValue(search);
  const queryKey = ["resource", definition.endpoint, page, debouncedSearch];
  const query = useQuery({ queryKey, queryFn: () => resourceService.list(definition.endpoint, page, debouncedSearch) });

  const save = useMutation({
    mutationFn: (payload: Record<string, unknown>) => editing ? resourceService.update(definition.endpoint, String(editing[definition.idKey]), payload) : resourceService.create(definition.endpoint, payload),
    onSuccess: () => { toast.success("Cambios guardados"); setEditing(undefined); queryClient.invalidateQueries({ queryKey: ["resource", definition.endpoint] }); },
    onError: (error) => toast.error(error.message)
  });
  const remove = useMutation({
    mutationFn: () => resourceService.remove(definition.endpoint, String(deleting?.[definition.idKey])),
    onSuccess: () => { toast.success("Registro eliminado"); setDeleting(null); queryClient.invalidateQueries({ queryKey: ["resource", definition.endpoint] }); },
    onError: (error) => toast.error(error.message)
  });

  function create() {
    if (definition.readOnly) router.push(definition.createHref ?? `${pathname}/nueva`);
    else setEditing(null);
  }

  function exportCsv() {
    const rows = query.data?.items ?? [];
    const fields = definition.fields.filter((field) => !field.hiddenInTable);
    const csv = [fields.map((field) => field.label), ...rows.map((row) => fields.map((field) => String(row[field.key] ?? "")))].map((line) => line.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(",")).join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    link.download = `${definition.title.toLowerCase().replaceAll(" ", "-")}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  return <section>
    <header className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><p className="eyebrow text-brand-orange">Operación</p><h1 className="mt-1 text-3xl font-semibold tracking-tight">{definition.title}</h1><p className="mt-2 text-sm text-slate-600">{definition.description}</p></div><div className="flex gap-2"><button className="button-secondary" onClick={exportCsv} disabled={!query.data?.items.length}><Download size={17} />Exportar</button>{definition.createLabel && <button className="button-primary" onClick={create}><Plus size={18} />{definition.createLabel}</button>}</div></header>
    <div className="card mb-4 flex flex-col gap-3 p-4 sm:flex-row"><div className="relative flex-1"><Search className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" /><input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} className="field pl-10" placeholder="Buscar en los registros…" /></div><select className="field sm:w-52" aria-label="Estado"><option>Todos los estados</option></select></div>
    {query.isLoading ? <TableSkeleton /> : query.isError ? <ErrorState retry={() => query.refetch()} /> : !query.data?.items.length ? <EmptyState /> : <ResourceTable definition={definition} rows={query.data.items} onEdit={setEditing} onDelete={setDeleting} />}
    {query.data && query.data.meta.pageCount > 1 && <footer className="mt-4 flex items-center justify-between text-sm text-slate-600"><span>Mostrando página {query.data.meta.page} de {query.data.meta.pageCount} · {query.data.meta.total} registros</span><div className="flex gap-2"><button className="button-secondary" onClick={() => setPage((value) => value - 1)} disabled={page <= 1}>Anterior</button><button className="button-secondary" onClick={() => setPage((value) => value + 1)} disabled={page >= query.data.meta.pageCount}>Siguiente</button></div></footer>}
    {editing !== undefined && <ResourceForm definition={definition} initial={editing ?? undefined} saving={save.isPending} onClose={() => setEditing(undefined)} onSave={(payload) => save.mutate(payload)} />}
    {deleting && <ConfirmDialog title="¿Eliminar este registro?" description="Esta acción no se puede deshacer y puede afectar datos relacionados." busy={remove.isPending} onCancel={() => setDeleting(null)} onConfirm={() => remove.mutate()} />}
  </section>;
}
