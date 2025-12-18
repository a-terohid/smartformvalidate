/**
 * versionFieldSchema
 *
 * Field representing the version of an entity.
 * Soft: Optional, must be a string.
 * Normal: Required, must follow Semantic Versioning (e.g., 1.2.0).
 * Strict: Required, must be a string with minimum length 5.
 */
export const versionFieldSchema = {
    fieldType: "version",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Must be a string
             */
            isString: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Must follow Semantic Versioning format: X.Y.Z
             */
            required: true,
            regex: /^\d+\.\d+\.\d+$/
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be a string
             * - Minimum length 5
             */
            required: true,
            isString: true,
            minLength: 5
        }
    }
};
