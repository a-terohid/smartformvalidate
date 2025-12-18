/**
 * Product Slug field schema.
 *
 * Description:
 * Represents the URL-friendly identifier for a product.
 * Typically used in URLs, SEO, and routing.
 */
export const productSlugFieldSchema = {
    fieldType: "productSlug",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Must only contain lowercase letters, numbers, and hyphens
             */
            isString: true,
            regex: /^[a-z0-9-]+$/
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Only lowercase English letters, numbers, and hyphens allowed
             */
            required: true,
            isString: true,
            regex: /^[a-z0-9-]+$/
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Enforces a minimum length of 3 characters
             * - Same character restrictions as normal level
             */
            required: true,
            isString: true,
            minLength: 3,
            regex: /^[a-z0-9-]+$/
        }
    }
};
