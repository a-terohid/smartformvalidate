/**
 * flagFieldSchema
 *
 * Field representing a boolean flag.
 * Soft: Optional, must be a boolean.
 * Normal: Required, must be a boolean.
 * Strict: Required, must be a boolean, default value is false.
 */
export const flagFieldSchema = {
    fieldType: "flag",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Must be a boolean
             */
            isBoolean: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Must be a boolean
             */
            required: true,
            isBoolean: true
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be a boolean
             * - Default value: false
             */
            required: true,
            isBoolean: true,
            defaultValue: false
        }
    }
};
