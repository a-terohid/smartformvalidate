import { FieldSchema } from "../../type";

/**
 * Annual Revenue field schema.
 *
 * Represents the company's total gross revenue for a full fiscal year.
 * This value is typically used for:
 * - Company classification (SME, Enterprise, etc.)
 * - Financial risk assessment
 * - Compliance and reporting requirements
 */
export const annualRevenueFieldSchema: FieldSchema = {
    fieldType: "annualRevenue",
    defaultLevel: "strict",

    rules: {
        /**
         * Soft validation:
         * - Allows zero or positive numbers
         * - Suitable for drafts or incomplete financial profiles
         */
        soft: {
            isNumber: true,
            minNumber: 0
        },

        /**
         * Normal validation:
         * - Requires a realistic minimum annual revenue
         * - Intended for active or registered companies
         */
        normal: {
            required: true,
            isNumber: true,
            minNumber: 1_000_000 // Minimum acceptable annual revenue
        },

        /**
         * Strict validation:
         * - Enforces a high minimum revenue threshold
         * - Intended for verified or enterprise-level companies
         */
        strict: {
            required: true,
            isNumber: true,
            minNumber: 50_000_000 // High minimum revenue requirement
        }
    }
};