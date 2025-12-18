/**
 * Maximum Order Quantity field schema.
 *
 * Description:
 * Defines the maximum order quantity rules for products.
 * Ensures orders stay within allowed limits and can reference minimum order values.
 */
export const maxOrderFieldSchema = {
    fieldType: "maxOrder",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Any numeric value is acceptable
             */
            isNumber: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Optional
             * - Must be an integer
             * - Minimum value is 1
             */
            isInteger: true,
            minNumber: 1
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be an integer
             * - Should be greater than or equal to the minimum order (minOrder field)
             */
            required: true,
            isInteger: true
        }
    }
};
