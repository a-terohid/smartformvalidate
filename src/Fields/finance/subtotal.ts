import { FieldSchema } from "../../type";

/**
 * Subtotal field schema.
 *
 * Validates the subtotal value of an order or invoice.
 * Different levels enforce progressively stricter rules.
 */
export const subtotalFieldSchema: FieldSchema = {
    fieldType: "subtotal",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Must be a number
             * - Minimum value 0
             * - Mainly checks type
             */
            isNumber: true,
            minNumber: 0
        },

        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required field
             * - Minimum value 0.01 (at least a cent/unit)
             */
            required: true,
            isNumber: true,
            minNumber: 0.01
        },

        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required field
             * - Minimum value 1 (at least one full unit)
             */
            required: true,
            isNumber: true,
            minNumber: 1
        }
    }
};