/**
 * Business License field schema.
 *
 * Description:
 * Handles validation for a company's business license document.
 * Includes conditional requirements based on company type.
 */
export const businessLicenseFieldSchema = {
    fieldType: "businessLicense",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Can accept a URL to the business license
             */
            isUrl: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required if companyType is 'Commercial'
             * - Accepts standard image files and PDFs
             */
            requiredIf: { field: "companyType", value: "Commercial" },
            isFileType: { allowedExtensions: ['pdf', 'jpg', 'png'] }
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Always required
             * - Only PDF format allowed
             */
            required: true,
            isFileType: { allowedExtensions: ['pdf'] }
        }
    }
};
