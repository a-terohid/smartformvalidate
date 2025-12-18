/**
 * Cover Letter field schema.
 *
 * Description:
 * Used for validating applicant cover letters.
 * Supports length checks and ensures presence for strict validation.
 */
export const coverLetterFieldSchema = {
    fieldType: "coverLetter",
    defaultLevel: "soft",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Maximum length: 2000 characters
             */
            isString: true,
            maxLength: 2000
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Optional
             * - Length between 100 and 3000 characters
             */
            isString: true,
            minLength: 100,
            maxLength: 3000
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Length between 200 and 5000 characters
             */
            required: true,
            isString: true,
            minLength: 200,
            maxLength: 5000
        }
    }
};
