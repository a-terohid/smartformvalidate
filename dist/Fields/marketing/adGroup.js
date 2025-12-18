/**
 * Ad Group field schema.
 *
 * Description:
 * Represents the name or identifier of an advertising group.
 * Useful for organizing campaigns, targeting, and reporting.
 */
export const adGroupFieldSchema = {
    fieldType: "adGroup",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Must be a string if provided
             */
            isString: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Optional but recommended
             * - String length between 3 and 50 characters
             */
            isString: true,
            minLength: 3,
            maxLength: 50
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - String length between 3 and 30 characters
             * - Ensures concise, standardized ad group names
             */
            required: true,
            isString: true,
            minLength: 3,
            maxLength: 30
        }
    }
};
