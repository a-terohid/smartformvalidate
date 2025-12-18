import { FieldSchema } from "../../type";
/**
 * Shareholders information of the company.
 *
 * Soft: allows a short description,
 * Normal: enforces a reasonable length for textual listing,
 * Strict: requires a detailed format, potentially structured for server processing (e.g., JSON keys like "name" and "shares").
 */
export declare const shareholdersFieldSchema: FieldSchema;
