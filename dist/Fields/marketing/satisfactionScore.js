/**
 * Satisfaction Score field schema.
 *
 * Description:
 * Represents a numeric score indicating user or customer satisfaction.
 * This field is commonly used in surveys, feedback systems,
 * and quality filtering or analytics.
 */
export const satisfactionScoreFieldSchema = {
    fieldType: "satisfactionScore",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Accepts numeric values within a small rating range
             * - Suitable for quick feedback or UI-level validation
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
             * - Must be an integer score
             * - Allows a broader rating scale for detailed feedback
             */
            required: true,
            isInteger: true,
            minNumber: 1,
            maxNumber: 10
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be an integer
             * - Only high satisfaction scores are accepted
             * - Useful for filtering promoters or premium feedback
             */
            required: true,
            isInteger: true,
            minNumber: 8,
            maxNumber: 10
        }
    }
};
