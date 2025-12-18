/**
 * Supplier field schema.
 *
 * Description:
 * Captures the supplier or vendor information for a product.
 * Ensures proper validation depending on the strictness level.
 */
export const supplierFieldSchema = {
    fieldType: "supplier",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Accepts any string
             */
            isString: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Must be a string
             * - Minimum length: 3 characters
             */
            required: true,
            isString: true,
            minLength: 3
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be a string
             * - Must be a valid UUID (unique supplier identifier)
             */
            required: true,
            isString: true,
            isUuid: true
        }
    }
};
