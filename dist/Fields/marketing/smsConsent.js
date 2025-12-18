/**
 * SMS Consent field schema.
 *
 * Description:
 * Indicates whether a user or customer has given explicit consent
 * to receive SMS messages. This field is critical for compliance
 * with privacy regulations and marketing permissions.
 */
export const smsConsentFieldSchema = {
    fieldType: "smsConsent",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Must be boolean if provided
             */
            isBoolean: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Ensures consent is explicitly set
             */
            required: true,
            isBoolean: true
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be boolean
             * - Used in regulated or sensitive environments
             */
            required: true,
            isBoolean: true
        }
    }
};
