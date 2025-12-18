/**
 * countFieldSchema
 *
 * Field representing a numeric count.
 * Soft: Optional, must be a number >= 0.
 * Normal: Required, integer >= 0.
 * Strict: Required, integer between 0 and 999,999.
 */
export const countFieldSchema = {
    fieldType: "count",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Must be a number
             * - Minimum value: 0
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
             * - Minimum value: 0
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
             * - Minimum value: 0
             * - Maximum value: 999,999
             */
            required: true,
            isInteger: true,
            minNumber: 0,
            maxNumber: 999999
        }
    }
};
