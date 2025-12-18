/**
 * Product Weight field schema.
 *
 * Description:
 * Defines the weight of a product.
 * Supports light validation or strict requirements for inventory and shipping calculations.
 */
export const weightFieldSchema = {
    fieldType: "weight",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Must be a number
             * - Can be zero (for virtual products or unknown weight)
             */
            isNumber: true,
            minNumber: 0
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Optional
             * - Weight must be at least 0.01
             * - Maximum reasonable weight is 500,000 units (e.g., grams)
             */
            isNumber: true,
            minNumber: 0.01,
            maxNumber: 500000
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Weight must be at least 1 unit
             * - Ensures proper handling for shipping and logistics
             */
            required: true,
            isNumber: true,
            minNumber: 1
        }
    }
};
