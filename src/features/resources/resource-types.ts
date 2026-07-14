export type FieldKind = "text" | "number" | "date" | "datetime-local" | "textarea" | "select" | "boolean";

export interface ResourceField {
  key: string;
  label: string;
  kind?: FieldKind;
  options?: string[];
  required?: boolean;
  mono?: boolean;
  status?: boolean;
  hiddenInTable?: boolean;
  hiddenInForm?: boolean;
}

export interface ResourceDefinition {
  title: string;
  description: string;
  endpoint: string;
  idKey: string;
  createLabel?: string;
  createHref?: string;
  readOnly?: boolean;
  fields: ResourceField[];
}

export interface PageMeta { total: number; page: number; pageSize: number; pageCount: number }
export interface PageResult { items: Record<string, unknown>[]; meta: PageMeta }
