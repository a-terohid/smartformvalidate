/**
 * Contract Start Date field schema.
 *
 * Description:
 * Defines the official start date of a contract.
 * This field is critical for legal validity, billing cycles,
 * and time-based business logic.
 */
export const contractStartFieldSchema = {
    fieldType: "contractStart",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Must be a valid date
             * - Allows flexible input during draft or early data entry
             */
            isDate: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Must be a valid date
             * - Cannot be unrealistically far in the future
             * - Suitable for standard business contracts
             */
            required: true,
            isDate: true,
            maxDate: "1_year_from_now"
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be a valid date
             * - Enforces near-term contract activation
             * - Ideal for regulated, financial, or time-sensitive agreements
             */
            required: true,
            isDate: true,
            maxDate: "6_months_from_now"
        }
    }
};
