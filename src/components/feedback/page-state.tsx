import { AlertTriangle, Inbox, RefreshCw } from "lucide-react";

export function TableSkeleton() {
  return <div className="card overflow-hidden" aria-label="Cargando datos"><div className="grid grid-cols-5 gap-4 border-b p-4">{Array.from({ length: 5 }).map((_, index) => <div key={index} className="skeleton h-4 rounded" />)}</div>{Array.from({ length: 7 }).map((_, row) => <div key={row} className="grid grid-cols-5 gap-4 border-b p-4 last:border-0">{Array.from({ length: 5 }).map((__, index) => <div key={index} className="skeleton h-5 rounded" />)}</div>)}</div>;
}

export function EmptyState({ title = "No hay registros", description = "Ajusta los filtros o crea el primer registro." }: { title?: string; description?: string }) {
  return <div className="card grid min-h-72 place-items-center p-8 text-center"><div><Inbox className="mx-auto text-slate-400" size={44} /><h3 className="mt-4 font-semibold">{title}</h3><p className="mt-1 text-sm text-slate-500">{description}</p></div></div>;
}

export function ErrorState({ retry }: { retry(): void }) {
  return <div className="card grid min-h-72 place-items-center p-8 text-center"><div><AlertTriangle className="mx-auto text-red-600" size={44} /><h3 className="mt-4 font-semibold">No pudimos cargar la información</h3><p className="mt-1 text-sm text-slate-500">Comprueba la conexión e inténtalo nuevamente.</p><button className="button-secondary mt-5" onClick={retry}><RefreshCw size={17} />Reintentar</button></div></div>;
}
