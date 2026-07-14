import type { OperationField } from "./operation-types";

interface OperationFieldProps { field: OperationField; value: string; onChange(value: string): void }

export function OperationFieldInput({ field, value, onChange }: OperationFieldProps) {
  const common = { value, onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => onChange(event.target.value), required: field.required, className: "field mt-1.5" };
  if (field.type === "textarea" || field.type === "json") return <textarea {...common} className="field mt-1.5 min-h-20 py-2 font-mono text-xs" placeholder={field.type === "json" ? "{}" : undefined} />;
  if (field.type === "select") return <select {...common}>{field.options?.map((option) => <option key={option}>{option}</option>)}</select>;
  return <input {...common} type={field.type ?? "text"} step={field.type === "number" ? "any" : undefined} />;
}
