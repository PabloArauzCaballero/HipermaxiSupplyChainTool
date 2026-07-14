"use client";

import { useMutation } from "@tanstack/react-query";
import { ArrowLeft, LoaderCircle, Plus, Save, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { toast } from "sonner";
import { apiClient } from "@/lib/api-client";
import type { SessionUser } from "@/lib/auth/session";
import type { OperationField, OperationSpec } from "./operation-types";
import { OperationFieldInput } from "./operation-field";

const initialValues = (fields: OperationField[], user: SessionUser) => Object.fromEntries(fields.map((field) => [field.key, field.defaultValue === "$USER" ? user.idEmpleado : field.defaultValue ?? ""]));
const parseValues = (values: Record<string, string>, fields: OperationField[]) => Object.fromEntries(Object.entries(values).flatMap(([key, raw]) => {
  if (raw === "") return [];
  const type = fields.find((field) => field.key === key)?.type;
  if (type === "number") return [[key, Number(raw)]];
  if (type === "json") return [[key, JSON.parse(raw)]];
  if (type === "datetime-local") return [[key, new Date(raw).toISOString()]];
  return [[key, raw]];
}));

export function OperationFormScreen({ spec, user }: { spec: OperationSpec; user: SessionUser }) {
  const router = useRouter();
  const [header, setHeader] = useState(() => initialValues(spec.headerFields, user));
  const [lines, setLines] = useState<Record<string, string>[]>(() => [initialValues(spec.lineFields, user)]);
  const mutation = useMutation({
    mutationFn: (payload: Record<string, unknown>) => apiClient.post(`/api/backend${spec.endpoint}`, payload),
    onSuccess: () => { toast.success("Operación registrada correctamente"); router.push(spec.backHref); router.refresh(); },
    onError: (error) => toast.error(error.message)
  });

  function updateLine(index: number, key: string, value: string) {
    setLines((current) => current.map((line, lineIndex) => lineIndex === index ? { ...line, [key]: value } : line));
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    try {
      const parsedLines = lines.map((line) => parseValues(line, spec.lineFields));
      if (spec.endpoint.includes("recepciones")) parsedLines.forEach((line) => { if (Number(line.cantidadAceptada) + Number(line.cantidadRechazada) > Number(line.cantidadRecibida)) throw new Error("Aceptada + rechazada no puede superar la cantidad recibida"); });
      if (spec.endpoint.includes("ordenes-compra")) parsedLines.forEach((line) => { if (Number(line.cantidadSolicitada) % Number(line.uxbAplicado) !== 0) throw new Error("Cada cantidad solicitada debe ser múltiplo de UxB"); });
      mutation.mutate({ ...parseValues(header, spec.headerFields), [spec.lineKey]: parsedLines });
    } catch (error) { toast.error(error instanceof Error ? error.message : "Revisa los datos ingresados"); }
  }

  return <form onSubmit={submit} className="pb-24"><header className="mb-6 flex items-start gap-3"><button type="button" className="button-secondary w-10 px-0" onClick={() => router.push(spec.backHref)} aria-label="Volver"><ArrowLeft size={18} /></button><div><p className="eyebrow text-brand-orange">Operación transaccional</p><h1 className="mt-1 text-3xl font-semibold">{spec.title}</h1><p className="mt-2 text-sm text-slate-600">{spec.description}</p></div></header><section className="card p-5"><h2 className="eyebrow text-brand-blue">Datos generales</h2><div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{spec.headerFields.map((field) => <label key={field.key} className={`text-sm font-medium ${field.type === "textarea" ? "xl:col-span-2" : ""}`}>{field.label}{field.required && <span className="text-red-600"> *</span>}<OperationFieldInput field={field} value={header[field.key]} onChange={(value) => setHeader({ ...header, [field.key]: value })} /></label>)}</div></section><section className="card mt-5 overflow-hidden"><header className="flex items-center justify-between border-b p-5"><div><p className="eyebrow text-brand-blue">Detalle</p><h2 className="mt-1 text-lg font-semibold">Líneas de operación</h2></div><button type="button" className="button-secondary" onClick={() => setLines([...lines, initialValues(spec.lineFields, user)])}><Plus size={17} />Agregar línea</button></header><div className="overflow-x-auto"><div className="min-w-[980px]">{lines.map((line, index) => <div key={index} className="grid items-end gap-3 border-b p-4 last:border-0" style={{ gridTemplateColumns: `repeat(${spec.lineFields.length}, minmax(130px, 1fr)) 44px` }}>{spec.lineFields.map((field) => <label key={field.key} className="text-xs font-semibold uppercase tracking-wide text-slate-600">{field.label}<OperationFieldInput field={field} value={line[field.key]} onChange={(value) => updateLine(index, field.key, value)} /></label>)}<button type="button" className="grid h-10 place-items-center rounded-lg text-red-700 hover:bg-red-50" disabled={lines.length === 1} onClick={() => setLines(lines.filter((_, lineIndex) => lineIndex !== index))} aria-label="Quitar línea"><Trash2 size={18} /></button></div>)}</div></div></section><footer className="fixed bottom-0 right-0 z-20 flex items-center justify-end gap-3 border-t bg-white/95 p-4 backdrop-blur lg:left-[264px]"><button type="button" className="button-secondary" onClick={() => router.push(spec.backHref)}>Descartar</button><button className="button-primary" disabled={mutation.isPending}>{mutation.isPending ? <LoaderCircle className="animate-spin" size={18} /> : <Save size={18} />}{spec.submitLabel}</button></footer></form>;
}
