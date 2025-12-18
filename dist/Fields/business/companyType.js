const COMPANY_TYPES = [
    "Joint Stock (Private)",
    "Limited Liability",
    "Cooperative",
    "Partnership",
    "Sole Proprietorship"
];
/**
 * Company Type field schema.
 *
 * Description:
 * Defines the legal structure of a company.
 * This field is typically used for compliance, contracts,
 * and business verification processes.
 */
export const companyTypeFieldSchema = {
    fieldType: "companyType",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Must match one of the predefined company types
             */
            isEnum: COMPANY_TYPES
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Limited to the most commonly used company structures
             */
            required: true,
            isEnum: COMPANY_TYPES.slice(0, 3)
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Restricted to core legal company types
             * - Suitable for regulated or financial systems
             */
            required: true,
            isEnum: ["Joint Stock (Private)", "Limited Liability"]
        }
    }
};
