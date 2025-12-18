import { FieldSchema } from "../../type";

/**
 * Company Name field schema.
 *
 * Description:
 * Represents the legal or registered name of a company or organization.
 * This field is commonly used in billing, invoices, and business profiles.
 */
export const companyNameFieldSchema: FieldSchema = {
    fieldType: "companyName",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Must be a string
             * - Minimum length of 3 characters
             */
            isString: true,
            minLength: 3
        },

        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Must be a string
             * - Reasonable length for most company names
             */
            required: true,
            isString: true,
            minLength: 5,
            maxLength: 150
        },

        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be a string
             * - Tighter length constraints for official/legal usage
             * - Allows Persian and English letters, spaces, dots, apostrophes and hyphens
             */
            required: true,
            isString: true,
            minLength: 10,
            maxLength: 100,
            regex: /^[a-zA-Z\u0600-\u06FF\s.'-]+$/
        }
    }
};