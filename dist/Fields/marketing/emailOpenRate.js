/**
 * Email Open Rate field schema.
 *
 * Description:
 * Represents the percentage of opened emails relative to the total
 * number of emails sent in a campaign.
 * This field is typically system-generated and used for analytics,
 * reporting, and performance evaluation rather than direct user input.
 */
export const emailOpenRateFieldSchema = {
    fieldType: "emailOpenRate",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Must be a number if provided
             * - Allows raw or partially processed data
             */
            isNumber: true,
            minNumber: 0
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Optional
             * - Must be a percentage between 0 and 100
             * - Suitable for dashboards and reports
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
             * - Ensures data completeness for analytics pipelines
             */
            required: true,
            isNumber: true,
            minNumber: 0,
            maxNumber: 100
        }
    }
};
