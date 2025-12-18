/**
 * Quantity field schema.
 *
 * Description:
 * Represents the number of items for a product or order.
 * Used in inventory, order processing, and stock management.
 */
export const quantityFieldSchema = {
    fieldType: "quantity",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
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
             * - Required
             * - Must be an integer
             * - Minimum value 0
             */
            required: true,
            isInteger: true,
            minNumber: 0
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be an integer
             * - Minimum 0, maximum 1,000,000
             * - Prevents unrealistic or erroneous quantities
             */
            required: true,
            isInteger: true,
            minNumber: 0,
            maxNumber: 1000000
        }
    }
};
