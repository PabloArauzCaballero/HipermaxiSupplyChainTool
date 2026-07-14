import type { LucideIcon } from "lucide-react";

export function MetricCard({ label, value, icon: Icon, alert }: { label: string; value: number; icon: LucideIcon; alert?: boolean }) {
  return <article className={`card relative overflow-hidden p-5 ${alert ? "border-red-200" : ""}`}><div className={`mb-5 grid h-10 w-10 place-items-center rounded-xl ${alert ? "bg-red-50 text-red-700" : "bg-blue-50 text-brand-blue"}`}><Icon size={21} /></div><p className="mono text-3xl font-semibold">{new Intl.NumberFormat("es-BO", { minimumIntegerDigits: 2 }).format(value ?? 0)}</p><p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p><span className={`absolute bottom-0 left-0 h-1 ${alert ? "w-full bg-red-600" : "w-16 bg-brand-orange"}`} /></article>;
}
