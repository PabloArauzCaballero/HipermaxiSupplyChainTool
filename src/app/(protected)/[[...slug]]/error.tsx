"use client";

import { AlertTriangle, RefreshCw } from "lucide-react";

export default function RouteError({ reset }: { error: Error & { digest?: string }; reset(): void }) {
  return <main className="grid min-h-screen place-items-center bg-brand-cream p-6"><div className="card max-w-lg p-8 text-center"><AlertTriangle className="mx-auto text-red-700" size={46} /><h1 className="mt-4 text-2xl font-semibold">La vista encontró un problema</h1><p className="mt-2 text-sm text-slate-600">No se perdió ningún dato. Puedes reintentar la carga de forma segura.</p><button onClick={reset} className="button-primary mt-6"><RefreshCw size={17} />Reintentar</button></div></main>;
}
