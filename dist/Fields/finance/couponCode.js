/**
 * Coupon Code field schema.
 *
 * Validates promotional or discount codes.
 * Increasing validation levels enforce stricter format, length, and allowed characters.
 */
export const couponCodeFieldSchema = {
    fieldType: "couponCode",
    defaultLevel: "soft",
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
             * Soft validation:
             * - Value must be a string
             * - Minimum length 4
             * - Lenient; mostly ensures type correctness
             */
            isString: true,
            minLength: 4
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /**
             * Normal validation:
             * - Length between 5 and 15
             * - Only uppercase letters, numbers, and hyphens allowed
             */
            isString: true,
            minLength: 5,
            maxLength: 15,
            regex: /^[A-Z0-9\-]+$/
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /**
             * Strict validation:
             * - Length between 8 and 10
             * - Only uppercase letters and numbers (no hyphens)
             */
            isString: true,
            minLength: 8,
            maxLength: 10,
            regex: /^[A-Z0-9]+$/
        }
    }
};
