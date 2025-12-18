import { FieldSchema } from "../../type";
/**
 * Company Website field schema.
 *
 * Represents the official website URL of the company.
 * Validation levels:
 * - Soft: Optional, just checks for a valid URL format.
 * - Normal: Required, URL must be valid.
 * - Strict: Required, must be a secure HTTPS URL.
 */
export declare const companyWebsiteFieldSchema: FieldSchema;
