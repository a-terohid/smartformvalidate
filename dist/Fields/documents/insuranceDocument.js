/**
 * Insurance Document field schema.
 *
 * Description:
 * Validates the submission of insurance-related documents.
 * Ensures file type compliance and enforces stricter rules for official submissions.
 */
export const insuranceDocumentFieldSchema = {
    fieldType: "insuranceDocument",
    defaultLevel: "soft",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Can provide a URL to the insurance document
             */
            isUrl: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Optional
             * - Accepts PDF, JPG, or PNG files
             */
            isFileType: { allowedExtensions: ['pdf', 'jpg', 'png'] }
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Only PDF format is allowed
             */
            required: true,
            isFileType: { allowedExtensions: ['pdf'] }
        }
    }
};
