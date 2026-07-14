import type { LucideIcon } from "lucide-react";
import { BarChart3, Bell, BookOpen, Boxes, ClipboardList, Gauge, PackageCheck, ShoppingCart, Store, Truck, Warehouse } from "lucide-react";

export interface NavItem { label: string; href: string; icon: LucideIcon; roles: string[] }

const INTERNAL = ["ADMIN", "COMPRAS", "PLANIFICADOR", "INVENTARIO", "PICKER", "PROVEEDORES_ADMIN", "CATALOGO_ADMIN", "NOTIFICACIONES_ADMIN"];

export const NAV_ITEMS: NavItem[] = [
  { label: "Panel operativo", href: "/dashboard", icon: Gauge, roles: INTERNAL },
  { label: "Analítica", href: "/analytics", icon: BarChart3, roles: ["ADMIN", "PLANIFICADOR"] },
  { label: "Catálogo", href: "/catalogo/productos", icon: BookOpen, roles: ["ADMIN", "CATALOGO_ADMIN"] },
  { label: "Proveedores", href: "/proveedores", icon: Truck, roles: ["ADMIN", "PROVEEDORES_ADMIN", "COMPRAS"] },
  { label: "Compras", href: "/compras/ordenes-compra", icon: ShoppingCart, roles: ["ADMIN", "COMPRAS", "PLANIFICADOR"] },
  { label: "Inventario", href: "/inventario/stock-ubicaciones", icon: Warehouse, roles: ["ADMIN", "INVENTARIO", "PICKER"] },
  { label: "Recepciones", href: "/inventario/recepciones", icon: PackageCheck, roles: ["ADMIN", "INVENTARIO", "PICKER"] },
  { label: "Reposición", href: "/sala/reposiciones", icon: Store, roles: ["ADMIN", "PICKER", "PICKER_EXTERNO"] },
  { label: "Planificación", href: "/planificacion/parametros", icon: ClipboardList, roles: ["ADMIN", "PLANIFICADOR"] },
  { label: "Operaciones bulk", href: "/planificacion/operaciones-bulk", icon: Boxes, roles: ["ADMIN", "PLANIFICADOR"] },
  { label: "Notificaciones", href: "/notificaciones", icon: Bell, roles: INTERNAL }
  ,{ label: "Mis despachos", href: "/portal/avisos-despacho", icon: Truck, roles: ["PROVEEDOR_EXTERNO_VENDEDOR"] }
];

export const hasAnyRole = (userRoles: string[], allowed: string[]) => userRoles.some((role) => allowed.includes(role));
