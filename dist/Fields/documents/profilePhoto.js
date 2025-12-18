/**
 * Profile Photo field schema.
 *
 * Description:
 * Validates user profile photos.
 * Supports URL validation, file type restrictions, and size limits.
 */
export const profilePhotoFieldSchema = {
    fieldType: "profilePhoto",
    defaultLevel: "normal",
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
             * - Optional
             * - Accepts only image files (jpg, jpeg, png)
             * - Maximum file size: 2MB
             */
            isFileType: { allowedExtensions: ['jpg', 'jpeg', 'png'], maxFileSize: 2097152 }
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Only jpg and png files are allowed
             */
            required: true,
            isFileType: { allowedExtensions: ['jpg', 'png'] }
        }
    }
};
