import { PackageSearch } from "lucide-react";

export function ExternalHomeScreen() {
  return <div className="card grid min-h-[55vh] place-items-center p-8 text-center"><div><PackageSearch className="mx-auto text-brand-blue" size={50} /><h1 className="mt-4 text-2xl font-semibold">Portal de proveedor</h1><p className="mt-2 max-w-md text-sm leading-6 text-slate-600">Tu cuenta está activa. Las funciones operativas visibles dependen del tipo de contacto asignado por Hipermaxi.</p></div></div>;
}
