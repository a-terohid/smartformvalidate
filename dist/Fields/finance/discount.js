/**
 * Discount field schema.
 *
 * Validates discount values applied to orders or invoices.
 * Soft, normal, and strict levels progressively enforce stricter checks.
 */
export const discountFieldSchema = {
    fieldType: "discount",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Must be a number
             * - Minimum 0
             * - Lenient; mainly type checking
             */
            isNumber: true,
            minNumber: 0
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required field
             * - Minimum 0
             * - Optionally, should not exceed 90% of subtotal
             *   (maxNumber can be computed dynamically using another field)
             */
            required: true,
            isNumber: true,
            minNumber: 0
            // maxNumber: { field: 'subtotal', ratio: 0.9 }
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required field
             * - Minimum 0
             * - Optionally, should not exceed 50% of subtotal
             */
            required: true,
            isNumber: true,
            minNumber: 0
            // maxNumber: { field: 'subtotal', ratio: 0.5 }
        }
    }
};
