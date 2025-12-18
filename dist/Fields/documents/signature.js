/**
 * Signature field schema.
 *
 * Description:
 * Handles the validation of user or official signatures.
 * Ensures proper file type and size, with stricter requirements for official use.
 */
export const signatureFieldSchema = {
    fieldType: "signature",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Can provide a URL to the signature
             */
            isUrl: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Usually stored as an image with transparent background
             * - Accepts PNG or SVG, max 1 MB
             */
            required: true,
            isFileType: { allowedExtensions: ['png', 'svg'], maxFileSize: 1048576 }
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Only PNG format is allowed for consistency
             */
            required: true,
            isFileType: { allowedExtensions: ['png'] }
        }
    }
};
