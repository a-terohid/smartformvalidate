import { FieldSchema } from "../../type";
/**
 * Company licenses or permits information.
 *
 * Soft:
 *  - Allows a brief textual description of licenses.
 *
 * Normal:
 *  - Requires a string with reasonable length.
 *  - Enforces a numeric-based format (e.g. license numbers separated by commas or dashes).
 *
 * Strict:
 *  - Requires a more detailed description.
 *  - Intended for validated, production-ready company records.
 */
export declare const licensesFieldSchema: FieldSchema;
