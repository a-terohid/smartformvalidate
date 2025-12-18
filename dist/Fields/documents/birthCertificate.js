/**
 * Birth Certificate field schema.
 *
 * Description:
 * Validates uploaded birth certificate documents.
 * Ensures correct file type and size limits.
 */
export const birthCertificateFieldSchema = {
    fieldType: "birthCertificate",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Accepts a URL to the birth certificate
             */
            isUrl: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Accepts standard image files and PDFs
             * - Maximum file size: 3 MB
             */
            required: true,
            isFileType: { allowedExtensions: ['jpg', 'jpeg', 'png', 'pdf'], maxFileSize: 3145728 }
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Only PDF or JPG formats allowed
             */
            required: true,
            isFileType: { allowedExtensions: ['pdf', 'jpg'] }
        }
    }
};
