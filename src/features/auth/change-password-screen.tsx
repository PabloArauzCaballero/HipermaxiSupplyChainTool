"use client";

import { useMutation } from "@tanstack/react-query";
import { KeyRound, LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { toast } from "sonner";
import { apiClient } from "@/lib/api-client";

export function ChangePasswordScreen() {
  const router = useRouter();
  const [fieldError, setFieldError] = useState("");
  const mutation = useMutation({
    mutationFn: (payload: { passwordActual: string; passwordNuevo: string }) => apiClient.patch("/api/backend/auth-externo/password", payload),
    onSuccess: () => { toast.success("Contraseña actualizada"); router.replace("/portal"); },
    onError: (error) => setFieldError(error.message)
  });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const passwordActual = String(form.get("passwordActual"));
    const passwordNuevo = String(form.get("passwordNuevo"));
    const confirmacion = String(form.get("confirmacion"));
    if (passwordNuevo.length < 8) return setFieldError("La contraseña nueva debe tener al menos 8 caracteres");
    if (passwordNuevo !== confirmacion) return setFieldError("Las contraseñas nuevas no coinciden");
    setFieldError("");
    mutation.mutate({ passwordActual, passwordNuevo });
  }

  return <main className="grid min-h-screen place-items-center bg-brand-blue p-5"><form onSubmit={submit} className="w-full max-w-md rounded-2xl bg-white p-7 shadow-float"><span className="grid h-12 w-12 place-items-center rounded-xl bg-orange-100 text-brand-orange"><KeyRound /></span><p className="eyebrow mt-5 text-brand-orange">Seguridad de cuenta</p><h1 className="mt-1 text-2xl font-semibold">Actualiza tu contraseña</h1><p className="mt-2 text-sm text-slate-600">Debes cambiar la contraseña temporal antes de continuar.</p>{fieldError && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800" role="alert">{fieldError}</p>}<label className="mt-5 block text-sm font-medium">Contraseña actual<input className="field mt-1.5" type="password" name="passwordActual" required autoComplete="current-password" /></label><label className="mt-4 block text-sm font-medium">Contraseña nueva<input className="field mt-1.5" type="password" name="passwordNuevo" required minLength={8} autoComplete="new-password" /></label><label className="mt-4 block text-sm font-medium">Confirmar contraseña<input className="field mt-1.5" type="password" name="confirmacion" required minLength={8} autoComplete="new-password" /></label><button className="button-primary mt-6 w-full" disabled={mutation.isPending}>{mutation.isPending && <LoaderCircle className="animate-spin" size={18} />}Guardar contraseña</button></form></main>;
}
