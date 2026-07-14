import Image from "next/image";

export function AuthLoading({ message = "Preparando acceso seguro…" }: { message?: string }) {
  return (
    <main className="grid min-h-screen place-items-center bg-brand-blue p-6">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 text-center shadow-float">
        <Image className="mx-auto h-auto w-44" src="/hipermaxi-logo.png" alt="Hipermaxi" width={200} height={200} priority />
        <div className="mx-auto mt-6 h-8 w-8 animate-spin rounded-full border-4 border-blue-100 border-t-brand-orange" aria-hidden />
        <p className="mt-4 text-sm font-medium text-slate-700" role="status" aria-live="polite">{message}</p>
        <p className="mt-1 text-xs text-slate-500">No cierres esta ventana.</p>
      </div>
    </main>
  );
}
