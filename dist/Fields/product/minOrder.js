/**
 * Minimum Order Quantity field schema.
 *
 * Description:
 * Defines the minimum order quantity rules for products.
 * Useful for e-commerce and inventory management to ensure valid order sizes.
 */
export const minOrderFieldSchema = {
    fieldType: "minOrder",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Accepts any number >= 1
             */
            isNumber: true,
            minNumber: 1
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Must be an integer
             * - Minimum order quantity is 1
             */
            required: true,
            isInteger: true,
            minNumber: 1
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be an integer
             * - Minimum order quantity is 1
             */
            required: true,
            isInteger: true,
            minNumber: 1
        }
    }
};
