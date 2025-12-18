import { FieldSchema } from "../../type";
/**
 * selectedOptionFieldSchema
 *
 * Field for capturing a selected option from a set of choices.
 * Soft: Can be any string.
 * Normal: Must match one of the options defined in the `options` field.
 * Strict: Required string with stricter system-level validation.
 */
export declare const selectedOptionFieldSchema: FieldSchema;
