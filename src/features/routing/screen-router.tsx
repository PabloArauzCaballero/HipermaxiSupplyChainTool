"use client";

import { AnalyticsScreen } from "@/features/analytics/analytics-screen";
import { AuditScreen } from "@/features/audit/audit-screen";
import { DashboardScreen } from "@/features/dashboard/dashboard-screen";
import { NoAccessScreen } from "@/features/common/no-access-screen";
import { NotFoundScreen } from "@/features/common/not-found-screen";
import { NotificationsScreen } from "@/features/notifications/notifications-screen";
import { PreferencesScreen } from "@/features/notifications/preferences-screen";
import { OperationFormScreen } from "@/features/operations/operation-form-screen";
import { OPERATION_SPECS } from "@/features/operations/operation-specs";
import { ReportsScreen } from "@/features/reports/reports-screen";
import { RESOURCE_DEFINITIONS } from "@/features/resources/resource-definitions";
import { ResourceScreen } from "@/features/resources/resource-screen";
import { SupplierDetailScreen } from "@/features/suppliers/supplier-detail-screen";
import { ExternalHomeScreen } from "@/features/suppliers/external-home-screen";
import type { SessionUser } from "@/lib/auth/session";

export function ScreenRouter({ slug, user }: { slug?: string[]; user: SessionUser }) {
  const path = slug?.join("/") || "dashboard";
  if (path === "dashboard") return <DashboardScreen />;
  if (path === "analytics") return <AnalyticsScreen />;
  if (path === "reportes") return <ReportsScreen />;
  if (path === "auditoria") return <AuditScreen />;
  if (path === "notificaciones") return <NotificationsScreen user={user} />;
  if (path === "notificaciones/preferencias") return <PreferencesScreen />;
  if (path === "portal") return <ExternalHomeScreen />;
  if (path === "sin-permiso") return <NoAccessScreen />;
  if (OPERATION_SPECS[path]) return <OperationFormScreen spec={OPERATION_SPECS[path]} user={user} />;
  if (RESOURCE_DEFINITIONS[path]) return <ResourceScreen definition={RESOURCE_DEFINITIONS[path]} />;
  if (slug?.[0] === "proveedores" && slug.length === 2) return <SupplierDetailScreen id={slug[1]} />;
  return <NotFoundScreen />;
}
