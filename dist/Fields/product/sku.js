/**
 * SKU (Stock Keeping Unit) field schema.
 *
 * Description:
 * Represents the unique identifier for a product in inventory systems.
 * Used for tracking stock, orders, and product management.
 */
export const skuFieldSchema = {
    fieldType: "sku",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Any string allowed
             */
            isString: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Must be 4-32 characters
             * - Allows any string
             */
            required: true,
            isString: true,
            minLength: 4,
            maxLength: 32
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - 6-20 characters
             * - Only uppercase letters, numbers, and hyphens
             * - Suitable for official inventory systems
             */
            required: true,
            isString: true,
            minLength: 6,
            maxLength: 20,
            regex: /^[A-Z0-9-]+$/
        }
    }
};
