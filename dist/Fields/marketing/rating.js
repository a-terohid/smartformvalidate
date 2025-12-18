/**
 * Rating field schema.
 *
 * Description:
 * Represents a numeric evaluation or score, typically used for user reviews, service ratings, or performance assessment.
 * Values are generally restricted to a fixed scale (e.g., 1–5).
 */
export const ratingFieldSchema = {
    fieldType: "rating",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Accepts any number between 1 and 5
             */
            isNumber: true,
            minNumber: 1,
            maxNumber: 5
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Must be an integer between 1 and 5
             */
            required: true,
            isInteger: true,
            minNumber: 1,
            maxNumber: 5
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be an integer between 1 and 5
             * - Suitable for high-confidence data collection or analytics
             */
            required: true,
            isInteger: true,
            minNumber: 1,
            maxNumber: 5
        }
    }
};
