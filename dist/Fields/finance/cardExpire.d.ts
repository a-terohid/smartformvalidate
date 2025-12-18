import { FieldSchema } from "../../type";
/**
 * Card expiration date field schema.
 * Expected format: MM/YY
 *
 * Validation levels:
 * - soft: Only validates format and basic expiration
 * - normal: Required and must not be expired
 * - strict: Required and must be valid for at least 1 more month
 *
 * This schema is designed for payment-related flows where
 * stricter validation is required.
 */
export declare const cardExpireFieldSchema: FieldSchema;
