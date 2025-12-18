/**
 * Invoice File field schema.
 *
 * Description:
 * Handles the upload and validation of invoice documents.
 * Ensures proper format and conditional strictness for regulatory or accounting compliance.
 */
export const invoiceFileFieldSchema = {
    fieldType: "invoiceFile",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Can provide a URL to the invoice file
             */
            isUrl: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Accepted formats: PDF, JPG, PNG
             */
            required: true,
            isFileType: { allowedExtensions: ['pdf', 'jpg', 'png'] }
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Only PDF files are allowed
             */
            required: true,
            isFileType: { allowedExtensions: ['pdf'] }
        }
    }
};
