export interface SessionUser {
  idEmpleado: string;
  nombreCompleto?: string;
  email?: string;
  roles: string[];
  idProveedor?: string;
  idUsuarioProveedor?: string;
}

export interface SessionPayload {
  exp?: number;
  sub?: string;
  idEmpleado?: string;
  nombreCompleto?: string;
  email?: string;
  roles?: string[];
  idProveedor?: string;
  idUsuarioProveedor?: string;
}

export const COOKIE_NAME = process.env.SESSION_COOKIE_NAME ?? "hipermaxi_scm_session";

const decodePayload = (token: string): SessionPayload => {
  const encoded = token.split(".")[1];
  if (!encoded) throw new Error("JWT sin payload");
  const normalized = encoded.replaceAll("-", "+").replaceAll("_", "/").padEnd(Math.ceil(encoded.length / 4) * 4, "=");
  const bytes = Uint8Array.from(atob(normalized), (character) => character.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes)) as SessionPayload;
};

export function decodeSession(token?: string): SessionUser | null {
  if (!token) return null;
  try {
    const payload = decodePayload(token);
    if (!payload.exp || payload.exp * 1000 <= Date.now()) return null;
    const idEmpleado = payload.idEmpleado ?? payload.sub;
    if (!idEmpleado) return null;
    return {
      idEmpleado,
      nombreCompleto: payload.nombreCompleto,
      email: payload.email,
      roles: payload.roles ?? [],
      idProveedor: payload.idProveedor,
      idUsuarioProveedor: payload.idUsuarioProveedor
    };
  } catch {
    return null;
  }
}

export const normalizedRoles = (roles: string[]) => roles.map((role) => {
  if (role === "PLANIFICACION") return "PLANIFICADOR";
  if (role === "SALA") return "PICKER";
  return role;
});
