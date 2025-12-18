/**
 * Product Size field schema.
 *
 * Description:
 * Defines the size of a product.
 * Supports free-form input or predefined standard sizes.
 */
export const sizeFieldSchema = {
    fieldType: "size",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Any string is accepted
             */
            isString: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Optional
             * - Must be a string
             * - Maximum 20 characters
             */
            isString: true,
            maxLength: 20
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must match one of the standard size options
             */
            required: true,
            isEnum: ["XS", "S", "M", "L", "XL", "XXL", "FreeSize"]
        }
    }
};
