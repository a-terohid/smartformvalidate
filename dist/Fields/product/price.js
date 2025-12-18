/**
 * Price field schema.
 *
 * Description:
 * Defines validation rules for product pricing.
 * Handles different levels of strictness depending on the system requirements.
 */
export const priceFieldSchema = {
    fieldType: "price",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Accepts any non-negative number
             */
            isNumber: true,
            minNumber: 0
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Must be a number
             * - Minimum allowed price is 0 (free products allowed)
             */
            required: true,
            isNumber: true,
            minNumber: 0
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be a number
             * - Minimum allowed price is 1000
             * - Must be an integer (no decimals)
             */
            required: true,
            isNumber: true,
            minNumber: 1000,
            isInteger: true
        }
    }
};
