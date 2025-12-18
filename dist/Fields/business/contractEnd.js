/**
 * Contract End Date field schema.
 *
 * Description:
 * Defines the official end date of a contract.
 * This field is critical for legal compliance, renewal processes,
 * and time-based business logic.
 */
export const contractEndFieldSchema = {
    fieldType: "contractEnd",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Must be a valid date
             * - Flexible for drafts or preliminary data entry
             */
            isDate: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Must be a valid date
             * - Typically allows some flexibility
             * - Consider adding minDate if contracts cannot end in the past
             */
            required: true,
            isDate: true
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be a valid date
             * - Ensures contract duration is at least 1 month from now
             * - Suitable for regulated or financial agreements
             */
            required: true,
            isDate: true,
            minDate: "1_month_from_now"
        }
    }
};
