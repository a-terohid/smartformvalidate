import { FieldSchema } from "../../type";
/**
 * IBAN (International Bank Account Number) field schema.
 *
 * Used to validate international bank account numbers.
 * Supports full IBAN validation including:
 * - Country code
 * - Length
 * - Checksum (MOD-97)
 *
 * Validation levels:
 * - soft: Basic string presence (non-blocking)
 * - normal: Required and fully validated IBAN
 * - strict: Same as normal (financial data must always be strict)
 */
export declare const ibanFieldSchema: FieldSchema;
