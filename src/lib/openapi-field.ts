/** A field the OpenAPI specification requires of a document, as text; the build fails naming the unit and the field where the document lacks it. */
export function required(unit: string, field: string, value: unknown): string {
  if (typeof value === "string" && value.trim().length > 0) return value;

  throw new Error(`${unit}: its OpenAPI document names no ${field}`);
}
