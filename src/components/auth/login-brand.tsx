import Image from "next/image";

export function LoginBrand() {
  return (
    <div className="mb-8 flex items-center gap-4">
      <div className="rounded-xl bg-white p-2 shadow-sm">
        <Image src="/hipermaxi-logo.png" alt="Hipermaxi" width={88} height={88} priority />
      </div>
      <div>
        <p className="eyebrow text-brand-orange">Operaciones Hipermaxi</p>
        <h1 className="text-2xl font-semibold text-white">Supply Chain Center</h1>
        <p className="mt-1 text-sm text-blue-100">Compras, inventario y planificación en un solo lugar.</p>
      </div>
    </div>
  );
}
