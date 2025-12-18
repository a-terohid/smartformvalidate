/**
 * Schema definition for billing address field.
 * Used for invoicing, payment verification, and legal documentation.
 */
export const billingAddressFieldSchema = {
    /** Unique identifier for billing address field */
    fieldType: "billingAddress",
    /**
     * Normal validation is the default since
     * billing address is usually required in payment flows.
     */
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation allows flexible input.
             * Suitable when billing address is optional
             * or may be auto-filled later.
             */
            isString: true,
            minLength: 5
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation enforces a reasonable
             * address length for billing purposes.
             */
            required: true,
            isString: true,
            minLength: 10,
            maxLength: 200
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation is used in financial
             * or compliance-sensitive workflows.
             * Allows only valid address characters.
             */
            required: true,
            isString: true,
            minLength: 15,
            maxLength: 150,
            regex: /^[a-zA-Z0-9\u0600-\u06FF\s\/\-\.,]+$/
        }
    }
};
