import type { ApiField } from "./schema";

export function FieldRows({ label, fields }: { label: string; fields: ApiField[] }) {
  if (fields.length === 0) return null;
  return (
    <div>
      <dt>{label}</dt>
      <dd>
        {fields
          .map((field) => `${field.name}: ${field.type}${field.required ? "*" : ""}`)
          .join(", ")}
      </dd>
    </div>
  );
}
