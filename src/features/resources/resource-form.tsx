"use client";

import { LoaderCircle, X } from "lucide-react";
import { FormEvent } from "react";
import type { ResourceDefinition, ResourceField } from "./resource-types";

interface ResourceFormProps { definition: ResourceDefinition; initial?: Record<string, unknown>; saving: boolean; onClose(): void; onSave(payload: Record<string, unknown>): void }

function Field({ field, value }: { field: ResourceField; value: unknown }) {
  const common = { name: field.key, required: field.required, defaultValue: String(value ?? ""), className: "field mt-1.5" };
  if (field.kind === "textarea") return <textarea {...common} className="field mt-1.5 min-h-24 py-2" />;
  if (field.kind === "select") return <select {...common}><option value="">Seleccionar</option>{field.options?.map((option) => <option key={option}>{option}</option>)}</select>;
  if (field.kind === "boolean") return <select {...common}><option value="true">Sí</option><option value="false">No</option></select>;
  return <input {...common} type={field.kind ?? "text"} step={field.kind === "number" ? "any" : undefined} />;
}

export function ResourceForm({ definition, initial, saving, onClose, onSave }: ResourceFormProps) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload: Record<string, unknown> = {};
    const form = new FormData(event.currentTarget);
    for (const field of definition.fields.filter((item) => !item.hiddenInForm)) {
      const raw = form.get(field.key);
      if (raw === "") continue;
      payload[field.key] = field.kind === "number" ? Number(raw) : field.kind === "boolean" ? raw === "true" : raw;
    }
    onSave(payload);
  }

  return <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/45 p-4" role="dialog" aria-modal="true"><form onSubmit={submit} className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-float"><header className="sticky top-0 flex items-center justify-between border-b bg-white p-5"><div><p className="eyebrow text-brand-orange">{initial ? "Edición" : "Nuevo registro"}</p><h2 className="text-xl font-semibold">{definition.title}</h2></div><button type="button" onClick={onClose} className="rounded-lg p-2 hover:bg-slate-100" aria-label="Cerrar"><X /></button></header><div className="grid gap-4 p-5 sm:grid-cols-2">{definition.fields.filter((field) => !field.hiddenInForm).map((field) => <label key={field.key} className={`text-sm font-medium ${field.kind === "textarea" ? "sm:col-span-2" : ""}`}>{field.label}{field.required && <span className="text-red-600"> *</span>}<Field field={field} value={initial?.[field.key]} /></label>)}</div><footer className="sticky bottom-0 flex justify-end gap-3 border-t bg-white p-5"><button type="button" onClick={onClose} className="button-secondary">Cancelar</button><button disabled={saving} className="button-primary">{saving && <LoaderCircle className="animate-spin" size={18} />}Guardar</button></footer></form></div>;
}
