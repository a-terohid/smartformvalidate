import { FieldSchema } from "../../type";

/**
 * Total field schema.
 *
 * Represents the total amount of an order, including subtotal, discount, tax, and shipping cost.
 * Validation levels enforce progressively stricter rules.
 */
export const totalFieldSchema: FieldSchema = {
    fieldType: "total",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Must be a number
             */
            isNumber: true
        },

        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required field
             * - Must be a number
             * - Minimum value 0.01
             * - (Optional) Could validate computational correctness:
             *   total = subtotal - discount + tax + shippingCost
             */
            required: true,
            isNumber: true,
            minNumber: 0.01
            // isEqualTo: { fields: ['subtotal', 'discount', 'tax', 'shippingCost'] }
        },

        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required field
             * - Must be a number
             * - Minimum value 1
             * - Could enforce exact calculation if validator exists
             */
            required: true,
            isNumber: true,
            minNumber: 1
        }
    }
};