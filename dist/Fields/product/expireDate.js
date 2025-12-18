/**
 * Expiration Date field schema.
 *
 * Description:
 * Captures the expiration date of a product.
 * Ensures that expired products are not processed or sold.
 */
export const expireDateFieldSchema = {
    fieldType: "expireDate",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Accepts any valid date
             */
            isDate: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Must be a valid date
             * - Cannot be in the past
             */
            isDate: true,
            minDate: "today"
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be a valid date
             * - Cannot be in the past
             * - Can optionally be compared with manufacturingDate for consistency
             */
            required: true,
            isDate: true,
            minDate: "today"
        }
    }
};
