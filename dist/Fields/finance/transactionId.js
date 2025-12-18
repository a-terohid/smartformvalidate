/**
 * Transaction ID field schema.
 *
 * Used to validate unique transaction identifiers in financial or banking operations.
 * Validation levels control strictness on format, length, and allowed characters.
 */
export const transactionIdFieldSchema = {
    fieldType: "transactionId",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
             * Soft validation:
             * Ensures value is a string with minimal length.
             * No restriction on character case or type beyond being a string.
             */
            isString: true,
            minLength: 10
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /**
             * Normal validation:
             * - Field is required
             * - Length between 15 and 60 characters
             * - Allows letters, numbers, and hyphens
             */
            required: true,
            isString: true,
            minLength: 15,
            maxLength: 60,
            regex: /^[a-zA-Z0-9\-]+$/
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /**
             * Strict validation:
             * - Field is required
             * - Length between 20 and 40 characters
             * - Only uppercase letters and numbers allowed
             * - Ensures stronger standardization for transaction IDs
             */
            required: true,
            isString: true,
            minLength: 20,
            maxLength: 40,
            regex: /^[A-Z0-9]+$/
        }
    }
};
