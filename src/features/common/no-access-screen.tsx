import Link from "next/link";
import { ShieldX } from "lucide-react";

export function NoAccessScreen() {
  return <div className="card grid min-h-[60vh] place-items-center p-8 text-center"><div><ShieldX className="mx-auto text-brand-orange" size={52} /><h1 className="mt-4 text-2xl font-semibold">No tienes permiso para esta vista</h1><p className="mt-2 text-sm text-slate-600">Tu sesión es válida, pero el rol asignado no autoriza esta operación.</p><Link href="/dashboard" className="button-primary mt-6">Volver al panel</Link></div></div>;
}
