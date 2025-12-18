/**
 * Feedback field schema.
 *
 * Description:
 * Captures user feedback or comments related to tickets, services, or products.
 * Useful for quality monitoring, user insights, and improvement tracking.
 */
export const feedbackFieldSchema = {
    fieldType: "feedback",
    defaultLevel: "soft",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Any string is allowed
             */
            isString: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Optional
             * - Must be between 5 and 100 characters
             */
            isString: true,
            minLength: 5,
            maxLength: 100
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be at least 10 characters
             */
            required: true,
            isString: true,
            minLength: 10
        }
    }
};
