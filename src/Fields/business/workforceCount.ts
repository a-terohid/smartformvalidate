import { FieldSchema } from "../../type";

/**
 * Workforce Count field schema.
 *
 * Represents the total number of employees working in a company.
 * This value is commonly used for:
 * - Company classification
 * - Legal and compliance checks
 * - Reporting and statistics
 */
export const workforceCountFieldSchema: FieldSchema = {
    fieldType: "workforceCount",
    defaultLevel: "normal",

    rules: {
        /**
         * Soft validation:
         * - Ensures the value is an integer number
         * - Suitable for early form input or drafts
         */
        soft: {
            isNumber: true,
            isInteger: true
        },

        /**
         * Normal validation:
         * - Requires a valid integer value
         * - Allows small to medium-sized companies
         */
        normal: {
            required: true,
            isNumber: true,
            isInteger: true,
            minNumber: 1,    // At least one employee
            maxNumber: 5000  // Reasonable upper bound for general companies
        },

        /**
         * Strict validation:
         * - Intended for verified company profiles
         * - Excludes micro-businesses
         * - Applies tighter upper limits
         */
        strict: {
            required: true,
            isNumber: true,
            isInteger: true,
            minNumber: 10,   // Minimum workforce for registered companies
            maxNumber: 1000  // Upper limit for controlled validation contexts
        }
    }
};