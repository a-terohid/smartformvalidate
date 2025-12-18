import { FieldSchema } from "../../type";
/**
 * versionFieldSchema
 *
 * Field representing the version of an entity.
 * Soft: Optional, must be a string.
 * Normal: Required, must follow Semantic Versioning (e.g., 1.2.0).
 * Strict: Required, must be a string with minimum length 5.
 */
export declare const versionFieldSchema: FieldSchema;
