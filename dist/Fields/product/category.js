/**
 * Product Category field schema.
 *
 * Description:
 * Defines the category under which a product is listed.
 * Helps with filtering, navigation, and analytics.
 */
export const categoryFieldSchema = {
    fieldType: "category",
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
             * - String with reasonable length limits
             */
            required: true,
            isString: true,
            minLength: 2,
            maxLength: 50
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be one of the predefined core categories
             */
            required: true,
            isEnum: ['Electronics', 'Fashion', 'Home', 'Beauty']
        }
    }
};
