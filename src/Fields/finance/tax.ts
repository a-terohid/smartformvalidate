import { FieldSchema } from "../../type";

/**
 * Tax field schema.
 *
 * Validates the tax applied on an order or invoice.
 * Different levels enforce progressively stricter rules.
 */
export const taxFieldSchema: FieldSchema = {
    fieldType: "tax",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Must be a number
             * - Minimum value 0
             */
            isNumber: true,
            minNumber: 0
        },

        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required field
             * - Must be a number
             * - Minimum value 0
             * - Optional: should not exceed 30% of subtotal
             */
            required: true,
            isNumber: true,
            minNumber: 0
            // maxNumber: { field: 'subtotal', ratio: 0.3 }
        },

        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required field
             * - Must be a number (decimals allowed)
             * - Minimum value 0
             */
            required: true,
            isNumber: true,
            isInteger: false,
            minNumber: 0
        }
    }
};