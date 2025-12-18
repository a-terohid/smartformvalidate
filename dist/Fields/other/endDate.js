/**
 * endDateFieldSchema
 *
 * End date of a project, course, or event.
 * Soft: Only checks for a valid date format.
 * Normal: Must be today or later.
 * Strict: Must be at least 1 month from today.
 */
export const endDateFieldSchema = {
    fieldType: "endDate",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Must be a valid date
             */
            isDate: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Must be a valid date
             * - Cannot be earlier than today
             */
            required: true,
            isDate: true,
            minDate: "today"
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be a valid date
             * - Must be at least 1 month from today
             */
            required: true,
            isDate: true,
            minDate: "1_months_from_now"
        }
    }
};
