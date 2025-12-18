/**
 * Referral Code field schema.
 *
 * Description:
 * Stores a code used to track referrals between users or campaigns.
 * Important for reward, tracking, and attribution mechanisms.
 */
export const referralCodeFieldSchema = {
    fieldType: "referralCode",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Must be a string if provided
             */
            isString: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Optional but recommended
             * - String length between 6 and 10 characters
             * - Only uppercase letters and digits allowed
             */
            isString: true,
            minLength: 6,
            maxLength: 10,
            regex: /^[A-Z0-9]+$/
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Exactly 8 characters
             * - Only uppercase letters and digits allowed
             * - Suitable for formal referral tracking and rewards
             */
            required: true,
            isString: true,
            minLength: 8,
            maxLength: 8,
            regex: /^[A-Z0-9]+$/
        }
    }
};
