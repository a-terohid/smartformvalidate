/**
 * Tax Certificate field schema.
 *
 * Description:
 * Validates the company's tax certificate document.
 * Ensures correct file type and enforces stricter rules for compliance.
 */
export const taxCertificateFieldSchema = {
    fieldType: "taxCertificate",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Can provide a URL to the tax certificate
             */
            isUrl: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Optional
             * - Accepts PDF or JPG files
             */
            isFileType: { allowedExtensions: ['pdf', 'jpg'] }
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Only PDF format is allowed for regulatory purposes
             */
            required: true,
            isFileType: { allowedExtensions: ['pdf'] }
        }
    }
};
