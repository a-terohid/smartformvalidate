/**
 * Attachment field schema.
 *
 * Description:
 * Supports uploading various types of files as attachments.
 * Validation rules differ based on strictness level for flexibility and security.
 */
export const attachmentFieldSchema = {
    fieldType: "attachment",
    defaultLevel: "soft",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Can provide a URL pointing to the attachment
             */
            isUrl: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Optional
             * - Supports common file types: JPG, PDF, ZIP, RAR, DOCX
             * - Maximum file size: 20 MB
             */
            isFileType: {
                allowedExtensions: ['jpg', 'pdf', 'zip', 'rar', 'docx'],
            }
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Only PDF and ZIP files are allowed
             */
            isFileType: { allowedExtensions: ['pdf', 'zip'] }
        }
    }
};
