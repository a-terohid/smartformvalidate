/**
 * Passport Photo field schema.
 *
 * Description:
 * Validates uploaded passport photos for applicants.
 * Ensures correct file type and conditional requirements based on nationality.
 */
export const passportPhotoFieldSchema = {
    fieldType: "passportPhoto",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Accepts a URL to the passport image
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
             * - Only JPG format allowed
             * - Conditionally required if nationality is International
             */
            required: true,
            isFileType: { allowedExtensions: ['jpg'] },
            requiredIf: { field: 'nationality', value: 'International' }
        }
    }
};
