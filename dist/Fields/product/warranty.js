/**
 * Product Warranty field schema.
 *
 * Description:
 * Captures the warranty information for a product.
 * Useful for customer assurance, support, and regulatory purposes.
 */
export const warrantyFieldSchema = {
    fieldType: "warranty",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Accepts any descriptive text
             */
            isString: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Optional
             * - Requires a minimum and maximum length to ensure meaningful content
             */
            isString: true,
            minLength: 5,
            maxLength: 100
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must include keywords like "Month" or "Year" for clarity
             */
            required: true,
            isString: true,
            mustInclude: "Month"
        }
    }
};
