import { normalizedRoles } from "./session";

const INTERNAL = ["ADMIN", "CATALOGO_ADMIN", "PROVEEDORES_ADMIN", "COMPRAS", "INVENTARIO", "PICKER", "PICKER_EXTERNO", "PLANIFICADOR", "NOTIFICACIONES_ADMIN"];

export const ROLE_ROUTES: Array<[string, string[]]> = [
  ["/auditoria", ["ADMIN"]],
  ["/analytics", ["ADMIN", "PLANIFICADOR"]],
  ["/reportes", ["ADMIN", "PLANIFICADOR", "COMPRAS"]],
  ["/dashboard", INTERNAL],
  ["/portal", ["PROVEEDOR_EXTERNO_VENDEDOR", "PICKER_EXTERNO"]],
  ["/catalogo", ["ADMIN", "CATALOGO_ADMIN"]],
  ["/proveedores", ["ADMIN", "PROVEEDORES_ADMIN", "COMPRAS"]],
  ["/compras", ["ADMIN", "COMPRAS", "PLANIFICADOR"]],
  ["/inventario", ["ADMIN", "INVENTARIO", "PICKER"]],
  ["/sala", ["ADMIN", "PICKER", "PICKER_EXTERNO"]],
  ["/planificacion", ["ADMIN", "PLANIFICADOR"]],
  ["/notificaciones/admin", ["ADMIN", "NOTIFICACIONES_ADMIN"]],
  ["/notificaciones", INTERNAL]
];

export function isAllowedPath(path: string, roles: string[]) {
  const required = ROLE_ROUTES.find(([prefix]) => path.startsWith(prefix))?.[1];
  return !required || normalizedRoles(roles).some((role) => required.includes(role));
}
