/**
 * IBAN (International Bank Account Number) field schema.
 *
 * Used to validate international bank account numbers.
 * Supports full IBAN validation including:
 * - Country code
 * - Length
 * - Checksum (MOD-97)
 *
 * Validation levels:
 * - soft: Basic string presence (non-blocking)
 * - normal: Required and fully validated IBAN
 * - strict: Same as normal (financial data must always be strict)
 */
export const ibanFieldSchema = {
    fieldType: "iban",
    /**
     * Default validation level.
     * IBAN is sensitive financial data, so normal validation is enforced by default.
     */
    defaultLevel: "normal",
    /**
     * Validation rules by strictness level.
     */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
             * Soft validation:
             * Only ensures the value is a string.
             * No format or checksum enforcement.
             */
            isString: true
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /**
             * Normal validation:
             * - Field is required
             * - Full IBAN validation (format + checksum)
             * - Enforces global IBAN length constraints
             */
            required: true,
            isIbanValid: true,
            minLength: 15,
            maxLength: 34
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /**
             * Strict validation:
             * Same as normal.
             * Financial identifiers should never allow relaxed rules.
             */
            required: true,
            isIbanValid: true,
            minLength: 15,
            maxLength: 34
        }
    }
};
