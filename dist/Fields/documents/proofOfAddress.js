/**
 * Proof of Address field schema.
 *
 * Description:
 * Validates uploaded documents that confirm a user's address.
 * Ensures correct file type and optional stricter requirements.
 */
export const proofOfAddressFieldSchema = {
    fieldType: "proofOfAddress",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Accepts a URL to the proof of address document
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
            isFileType: { allowedExtensions: ['pdf', 'jpg', 'png'] }
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Only PDF format allowed
             */
            required: true,
            isFileType: { allowedExtensions: ['pdf'] }
        }
    }
};
