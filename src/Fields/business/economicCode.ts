import { FieldSchema } from "../../type";

/**
 * Iranian Economic Code field schema.
 *
 * This schema validates the official Iranian Economic Code
 * used for legal entities and tax-related registrations.
 *
 * Specifications:
 * - Country: Iran (IR)
 * - Identifier type: Economic Code
 * - Length: 12 digits
 * - Format: Numeric only
 */
export const economicCodeFieldSchema: FieldSchema = {
    fieldType: "economicCode",
    defaultLevel: "normal",

    rules: {
        /**
         * Soft validation:
         * - Only ensures the value is a string
         * - Minimal length check for early user input
         */
        soft: {
            isString: true,
            minLength: 10
        },

        /**
         * Normal validation:
         * - Requires a value
         * - Validates Iranian Economic Code format
         * - No checksum enforcement
         */
        normal: {
            required: true,
            isNationalCompanyId: {
                country: "IR",
                type: "ECONOMIC_CODE",
                length: [12],
                regex: /^\d+$/
            }
        },

        /**
         * Strict validation:
         * - Enforces exact format rules
         * - Intended for tax, billing, and legal operations
         */
        strict: {
            required: true,
            isNationalCompanyId: {
                country: "IR",
                type: "ECONOMIC_CODE",
                length: [12],
                regex: /^\d+$/,
                checksum: false // No official checksum algorithm is publicly enforced
            }
        }
    }
};