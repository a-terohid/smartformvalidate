import { FieldSchema } from "../../type";
/**
 * endDateFieldSchema
 *
 * End date of a project, course, or event.
 * Soft: Only checks for a valid date format.
 * Normal: Must be today or later.
 * Strict: Must be at least 1 month from today.
 */
export declare const endDateFieldSchema: FieldSchema;
