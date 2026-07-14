import { AlertTriangle } from "lucide-react";

interface ConfirmDialogProps { title: string; description: string; busy?: boolean; onCancel(): void; onConfirm(): void }

export function ConfirmDialog({ title, description, busy, onCancel, onConfirm }: ConfirmDialogProps) {
  return <div className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/45 p-4" role="alertdialog" aria-modal="true"><div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-float"><span className="grid h-11 w-11 place-items-center rounded-full bg-red-50 text-red-700"><AlertTriangle /></span><h2 className="mt-4 text-xl font-semibold">{title}</h2><p className="mt-2 text-sm leading-6 text-slate-600">{description}</p><div className="mt-6 flex justify-end gap-3"><button className="button-secondary" onClick={onCancel} disabled={busy}>Volver</button><button className="button-primary bg-red-700 hover:bg-red-800" onClick={onConfirm} disabled={busy}>Eliminar</button></div></div></div>;
}
