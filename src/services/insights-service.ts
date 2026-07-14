import { apiClient } from "@/lib/api-client";

const root = "/api/backend/insights";

export interface DashboardData { summary: Record<string, number>; orders: Record<string, unknown>[] }
export interface AnalyticsData { stockByBranch: Record<string, unknown>[]; suppliers: Record<string, unknown>[] }

export const insightsService = {
  dashboard: () => apiClient.get<DashboardData>(`${root}/dashboard`),
  analytics: () => apiClient.get<AnalyticsData>(`${root}/analytics`),
  reports: () => apiClient.get<Record<string, unknown>>(`${root}/reports`),
  audit: () => apiClient.get<Record<string, unknown>[]>(`${root}/audit`)
};
