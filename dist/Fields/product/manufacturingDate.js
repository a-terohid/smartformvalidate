/**
 * Manufacturing Date field schema.
 *
 * Description:
 * Captures the manufacturing date of a product.
 * Useful for inventory management, warranty calculation, and regulatory compliance.
 */
export const manufacturingDateFieldSchema = {
    fieldType: "manufacturingDate",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Accepts any valid date format
             */
            isDate: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Must be a valid date
             * - Cannot be a future date
             */
            required: true,
            isDate: true,
            maxDate: "today"
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be a valid date
             * - Future dates are not allowed
             */
            required: true,
            isDate: true,
            maxDate: "today"
        }
    }
};
