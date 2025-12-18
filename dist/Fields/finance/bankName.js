/**
 * Bank name field schema.
 *
 * Used to validate the official name of a bank or financial institution.
 * This field is treated as descriptive data, not a controlled enum,
 * to allow flexibility for new or international banks.
 */
export const bankNameFieldSchema = {
    /** Unique identifier for bank name field */
    fieldType: "bankName",
    /**
     * Default validation level.
     * Normal level enforces required presence with reasonable constraints.
     */
    defaultLevel: "normal",
    /**
     * Validation rules grouped by strictness level.
     */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
             * Soft validation:
             * Ensures the value is a string with minimal length.
             * Does not enforce format or character restrictions.
             */
            isString: true,
            minLength: 3
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /**
             * Normal validation:
             * - Field is required
             * - Must be a readable bank name
             * - Supports Persian and English characters
             */
            required: true,
            isString: true,
            minLength: 3,
            maxLength: 100,
            regex: /^[a-zA-Z\u0600-\u06FF\s.\-]+$/
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /**
             * Strict validation:
             * Same as normal, but slightly tighter length constraint.
             * Still NOT restricted to a fixed enum to avoid future breakage.
             */
            required: true,
            isString: true,
            minLength: 3,
            maxLength: 70,
            regex: /^[a-zA-Z\u0600-\u06FF\s.\-]+$/
        }
    }
};
