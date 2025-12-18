/**
 * Order ID field schema.
 *
 * Validates unique order identifiers in transactions or e-commerce systems.
 * Different validation levels enforce increasing strictness on format, length, and allowed characters.
 */
export const orderIdFieldSchema = {
    fieldType: "orderId",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
             * Soft validation:
             * - Value must be a string
             * - Minimum length 5 characters
             * - Very lenient; mostly ensures type correctness
             */
            isString: true,
            minLength: 5
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /**
             * Normal validation:
             * - Field is required
             * - Length between 8 and 20
             * - Only numeric characters allowed
             */
            required: true,
            isString: true,
            minLength: 8,
            maxLength: 20,
            regex: /^[0-9]+$/
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /**
             * Strict validation:
             * - Field is required
             * - Exactly 12 characters
             * - Only uppercase letters and numbers
             */
            required: true,
            isString: true,
            minLength: 12,
            maxLength: 12,
            regex: /^[A-Z0-9]+$/
        }
    }
};
