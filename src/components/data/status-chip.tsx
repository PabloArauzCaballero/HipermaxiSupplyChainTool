const success = ["ACTIVO", "VALIDADA", "ENVIADA", "RECIBIDA_TOTAL", "RECIBIDA_COMPLETA", "CERRADA", "COMPLETADO", "VENDIBLE"];
const danger = ["INACTIVO", "BLOQUEADO", "CANCELADA", "AUTO_CANCELADA", "RECHAZADA", "FALLIDA", "VENCIDO", "MERMA"];
const warning = ["PENDIENTE", "EN_PROCESO", "EMITIDA", "EN_COLA", "RECIBIDA_PARCIAL"];

export function StatusChip({ value }: { value: unknown }) {
  const label = String(value ?? "—");
  const group = success.some((item) => label.includes(item)) ? "bg-emerald-50 text-emerald-800 ring-emerald-200" : danger.some((item) => label.includes(item)) ? "bg-red-50 text-red-800 ring-red-200" : warning.some((item) => label.includes(item)) ? "bg-amber-50 text-amber-800 ring-amber-200" : "bg-blue-50 text-brand-blue ring-blue-200";
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ring-1 ring-inset ${group}`}>{label.replaceAll("_", " ")}</span>;
}
