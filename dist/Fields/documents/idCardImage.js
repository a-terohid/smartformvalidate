/**
 * ID Card Image field schema.
 *
 * Description:
 * Validates uploaded images of user ID cards.
 * Ensures proper file type and quality constraints.
 */
export const idCardImageFieldSchema = {
    fieldType: "idCardImage",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Accepts a URL to the image
             */
            isUrl: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Accepts standard image files and PDFs
             */
            required: true,
            isFileType: { allowedExtensions: ['jpg', 'jpeg', 'png', 'pdf'] }
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Only high-quality formats allowed (jpg or pdf)
             */
            required: true,
            isFileType: { allowedExtensions: ['jpg', 'pdf'] }
        }
    }
};
