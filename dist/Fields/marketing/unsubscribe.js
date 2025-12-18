/**
 * Unsubscribe field schema.
 *
 * Description:
 * Indicates whether the user has opted out of communications
 * such as emails, notifications, or marketing messages.
 * This field is commonly used for compliance with privacy
 * and communication regulations.
 */
export const unsubscribeFieldSchema = {
    fieldType: "unsubscribe",
    defaultLevel: "soft",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Must be a boolean value if provided
             */
            isBoolean: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Optional
             * - Explicit boolean value expected
             * - Suitable for most user-facing forms
             */
            isBoolean: true
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be a boolean
             * - Ensures explicit user intent (true / false)
             * - Recommended for compliance-sensitive systems
             */
            required: true,
            isBoolean: true
        }
    }
};
