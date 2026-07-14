import Link from "next/link";
import { SearchX } from "lucide-react";

export function NotFoundScreen() {
  return <div className="card grid min-h-[60vh] place-items-center p-8 text-center"><div><SearchX className="mx-auto text-slate-400" size={52} /><h1 className="mt-4 text-2xl font-semibold">Vista no encontrada</h1><p className="mt-2 text-sm text-slate-600">La ruta solicitada no pertenece al módulo habilitado.</p><Link href="/dashboard" className="button-primary mt-6">Ir al panel</Link></div></div>;
}
