/**
 * Product Brand field schema.
 *
 * Description:
 * Defines the brand or manufacturer of a product.
 * Useful for filtering, branding, and catalog management.
 */
export const brandFieldSchema = {
    fieldType: "brand",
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
             * - String with reasonable length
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
             * - Must match typical brand name format
             * - Only letters, numbers, spaces, and '&' allowed
             */
            required: true,
            isString: true,
            regex: /^[a-zA-Z0-9\s&]+$/
        }
    }
};
