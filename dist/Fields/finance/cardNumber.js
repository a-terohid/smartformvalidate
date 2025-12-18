/**
 * Card number field schema.
 * Validates bank card numbers using numeric-only rules
 * and the Luhn algorithm for integrity.
 */
export const cardNumberFieldSchema = {
    fieldType: "cardNumber",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /** Accepts numeric string only, no validation on length or checksum */
            isNumericString: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            required: true,
            /** Validates length range and Luhn checksum */
            isCreditCard: {
                minLength: 16,
                maxLength: 19
            }
        },
        // ------------------- Strict Level -------------------
        strict: {
            required: true,
            /** Enforces exactly 16-digit card numbers with Luhn validation */
            isCreditCard: {
                minLength: 16,
                maxLength: 16
            }
        }
    }
};
