/**
 * Review Text field schema.
 *
 * Description:
 * Captures textual feedback or commentary from users.
 * Often paired with a numeric rating for product or service reviews.
 */
export const reviewTextFieldSchema = {
    fieldType: "reviewText",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Maximum length of 2000 characters
             */
            isString: true,
            maxLength: 2000
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Optional
             * - Length between 10 and 1000 characters
             */
            isString: true,
            minLength: 10,
            maxLength: 1000
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Length between 20 and 500 characters
             * - Suitable for verified or moderated reviews
             */
            required: true,
            isString: true,
            minLength: 20,
            maxLength: 500
        }
    }
};
