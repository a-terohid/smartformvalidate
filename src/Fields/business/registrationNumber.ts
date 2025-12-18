import { FieldSchema } from "../../type";

/**
 * Company registration number field schema.
 * 
 * This schema validates legal entity registration numbers
 * based on country-specific rules.
 * 
 * Current configuration:
 * - Country: UK (England)
 * - Identifier: Companies House Registration Number
 */
export const registrationNumberFieldSchema: FieldSchema = {
    fieldType: "registrationNumber",
    defaultLevel: "strict",

    rules: {
        /**
         * Soft validation:
         * - Only checks basic string format
         * - Used for drafts or incomplete forms
         */
        soft: {
            isString: true,
            minLength: 8
        },

        /**
         * Normal validation:
         * - Requires a value
         * - Validates UK company registration number format
         * - No checksum enforcement
         */
        normal: {
            required: true,
            isNationalCompanyId: {
                country: "UK",
                type: "COMPANY_REGISTRATION",
                length: [8], // UK Companies House numbers are usually 8 characters
                regex: /^[A-Z0-9]{8}$/ // Alphanumeric, uppercase
            }
        },

        /**
         * Strict validation:
         * - Same format rules as normal
         * - Enforces additional internal validation if supported
         * - Intended for financial or legal-critical operations
         */
        strict: {
            required: true,
            isNationalCompanyId: {
                country: "UK",
                type: "COMPANY_REGISTRATION",
                length: [8],
                regex: /^[A-Z0-9]{8}$/,
                checksum: false // UK registration numbers do not use a checksum algorithm
            }
        }
    }
};