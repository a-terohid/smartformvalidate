import { FieldSchema } from "../../type";
/**
 * countFieldSchema
 *
 * Field representing a numeric count.
 * Soft: Optional, must be a number >= 0.
 * Normal: Required, integer >= 0.
 * Strict: Required, integer between 0 and 999,999.
 */
export declare const countFieldSchema: FieldSchema;
