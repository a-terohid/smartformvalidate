import { FieldSchema } from "../../type";

/**
 * Shipping Cost field schema.
 *
 * Validates the cost of shipping for an order.
 * Different levels enforce progressively stricter rules.
 */
export const shippingCostFieldSchema: FieldSchema = {
    fieldType: "shippingCost",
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
             * - Maximum value 1,000,000 (logical upper limit depending on currency)
             */
            required: true,
            isNumber: true,
            minNumber: 0,
            maxNumber: 1000000
        },

        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required field
             * - Must be a number
             * - Minimum value 0
             */
            required: true,
            isNumber: true,
            minNumber: 0
        }
    }
};