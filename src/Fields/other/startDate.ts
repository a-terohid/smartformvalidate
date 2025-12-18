import { FieldSchema } from "../../type";

/**
 * Start Date field schema.
 *
 * Description:
 * Captures the start date of a project, event, or period.
 * Validation strictness affects required status and allowed date range.
 */
export const startDateFieldSchema: FieldSchema = {
    fieldType: "startDate",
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
             * - Cannot be earlier than 2000-01-01
             */
            required: true,
            isDate: true,
            minDate: "2000-01-01"
        },

        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be a valid date
             * - Cannot be in the past (must be today or later)
             */
            required: true,
            isDate: true,
            minDate: "today"
        }
    }
};