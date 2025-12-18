/**
 * Email Click Rate field schema.
 *
 * Description:
 * Represents the percentage of users who clicked on at least one link
 * in an email relative to the total number of delivered emails.
 * This metric is a key performance indicator (KPI) in email marketing
 * and is typically calculated by the system, not entered manually.
 */
export const emailClickRateFieldSchema = {
    fieldType: "emailClickRate",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Must be a number if provided
             * - Useful for raw or intermediate analytics data
             */
            isNumber: true,
            minNumber: 0
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Optional
             * - Must be a valid percentage (0–100)
             * - Suitable for reporting dashboards
             */
            isNumber: true,
            minNumber: 0,
            maxNumber: 100
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be a valid percentage (0–100)
             * - Ensures consistency for analytics and BI pipelines
             */
            required: true,
            isNumber: true,
            minNumber: 0,
            maxNumber: 100
        }
    }
};
