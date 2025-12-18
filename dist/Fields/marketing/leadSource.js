const LEAD_SOURCES = [
    "Social Media",
    "Google Search",
    "Referral",
    "Email Campaign",
    "Direct Visit"
];
/**
 * Lead Source field schema.
 *
 * Description:
 * Identifies how a potential customer or lead discovered the business.
 * This field is commonly used for marketing analysis,
 * conversion tracking, and performance optimization.
 */
export const leadSourceFieldSchema = {
    fieldType: "leadSource",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Must be one of the predefined lead source values
             * - Suitable for analytics or low-friction forms
             */
            isEnum: LEAD_SOURCES
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Allows all supported lead sources
             * - Appropriate for standard CRM or signup flows
             */
            required: true,
            isEnum: LEAD_SOURCES
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Limited to high-intent acquisition channels
             * - Useful for performance-sensitive or sales-qualified leads
             */
            required: true,
            isEnum: ["Google Search", "Direct Visit"]
        }
    }
};
