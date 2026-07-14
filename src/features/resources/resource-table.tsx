import { Pencil, Trash2 } from "lucide-react";
import { StatusChip } from "@/components/data/status-chip";
import type { ResourceDefinition } from "./resource-types";

interface ResourceTableProps { definition: ResourceDefinition; rows: Record<string, unknown>[]; onEdit(row: Record<string, unknown>): void; onDelete(row: Record<string, unknown>): void }

const format = (value: unknown, key: string) => {
  if (value === null || value === undefined || value === "") return "—";
  if (/monto|costo/i.test(key)) return new Intl.NumberFormat("es-BO", { style: "currency", currency: "BOB" }).format(Number(value));
  if (/fecha/i.test(key)) { const date = new Date(String(value)); if (!Number.isNaN(date.valueOf())) return new Intl.DateTimeFormat("es-BO", { dateStyle: "medium" }).format(date); }
  if (typeof value === "boolean") return value ? "Sí" : "No";
  return String(value);
};

export function ResourceTable({ definition, rows, onEdit, onDelete }: ResourceTableProps) {
  const fields = definition.fields.filter((field) => !field.hiddenInTable);
  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse text-left text-sm">
          <thead className="sticky top-0 bg-slate-50"><tr>{fields.map((field) => <th key={field.key} className="border-b px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-600">{field.label}</th>)}{!definition.readOnly && <th className="border-b px-4 py-3 text-right text-xs uppercase text-slate-500">Acciones</th>}</tr></thead>
          <tbody>{rows.map((row) => <tr key={String(row[definition.idKey])} className="border-b last:border-0 hover:bg-blue-50/40">{fields.map((field) => <td key={field.key} className={`max-w-72 px-4 py-3 ${field.mono ? "mono text-xs" : ""}`}>{field.status ? <StatusChip value={row[field.key]} /> : <span className="line-clamp-2">{format(row[field.key], field.key)}</span>}</td>)}{!definition.readOnly && <td className="px-4 py-3"><div className="flex justify-end gap-1"><button className="rounded-lg p-2 text-brand-blue hover:bg-blue-50" onClick={() => onEdit(row)} aria-label="Editar"><Pencil size={17} /></button><button className="rounded-lg p-2 text-red-700 hover:bg-red-50" onClick={() => onDelete(row)} aria-label="Eliminar"><Trash2 size={17} /></button></div></td>}</tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}
