/**
 * Product Name field schema.
 *
 * Description:
 * Represents the display name of a product.
 * Used in listings, product pages, and search functionalities.
 */
export const productNameFieldSchema = {
    fieldType: "productName",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Minimum length of 2 characters
             */
            isString: true,
            minLength: 2
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Typical length limits for product names
             */
            required: true,
            isString: true,
            minLength: 3,
            maxLength: 150
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Only allows Persian/English letters, numbers, spaces, dots, hyphens, and parentheses
             * - Suitable for regulated or high-quality product data
             */
            required: true,
            isString: true,
            minLength: 5,
            maxLength: 100,
            regex: /^[a-zA-Z\u0600-\u06FF0-9\s.\-\(\)]+$/
        }
    }
};
