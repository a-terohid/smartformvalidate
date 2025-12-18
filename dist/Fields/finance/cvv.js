/**
 * CVV / CVC field schema.
 * Accepts 3 or 4 digit numeric security codes.
 */
export const cvvFieldSchema = {
    fieldType: "cvv",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /** Only checks that the value is a numeric string */
            isNumericString: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            required: true,
            /** Allows both Visa/Master (3) and Amex (4) CVVs */
            regex: /^\d{3,4}$/
        },
        // ------------------- Strict Level -------------------
        strict: {
            required: true,
            /** Enforces strict 3–4 digit CVV format */
            regex: /^\d{3,4}$/
        }
    }
};
