/**
 * Resume field schema.
 *
 * Description:
 * Used for validating candidate resumes or CVs.
 * Ensures file type and size compliance for upload or submission.
 */
export const resumeFieldSchema = {
    fieldType: "resume",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Must be a valid URL if provided
             */
            isUrl: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Must be a file of type PDF, DOC, or DOCX
             * - Maximum file size: 5 MB
             */
            required: true,
            isFileType: { allowedExtensions: ['pdf', 'doc', 'docx'], maxFileSize: 5242880 }
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Only PDF files allowed
             */
            required: true,
            isFileType: { allowedExtensions: ['pdf'] }
        }
    }
};
