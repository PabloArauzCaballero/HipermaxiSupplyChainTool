import { apiClient } from "@/lib/api-client";
import type { PageResult } from "@/features/resources/resource-types";

const base = "/api/backend";

export const resourceService = {
  list(endpoint: string, page: number, q: string) {
    const params = new URLSearchParams({ paged: "true", page: String(page), pageSize: "20", q, sort: "fechaRegistro", order: "DESC" });
    return apiClient.get<PageResult>(`${base}${endpoint}?${params}`);
  },
  create(endpoint: string, payload: Record<string, unknown>) {
    return apiClient.post(`${base}${endpoint}`, payload);
  },
  update(endpoint: string, id: string, payload: Record<string, unknown>) {
    return apiClient.patch(`${base}${endpoint}/${id}`, payload);
  },
  remove(endpoint: string, id: string) {
    return apiClient.delete(`${base}${endpoint}/${id}`);
  }
};
