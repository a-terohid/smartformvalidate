/**
 * Referral From field schema.
 *
 * Description:
 * Tracks the user or source that referred the current user.
 * Useful for attribution, rewards, and analytics.
 */
export const referralFromFieldSchema = {
    fieldType: "referralFrom",
    defaultLevel: "soft",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Must be a valid UUID if provided
             */
            isUuid: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Optional
             * - Must be a valid UUID if provided
             */
            isUuid: true
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be a valid UUID
             * - Ensures referral source is always recorded
             */
            required: true,
            isUuid: true
        }
    }
};
