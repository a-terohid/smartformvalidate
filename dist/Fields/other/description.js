/**
 * Description field schema.
 *
 * Description:
 * Captures a detailed textual description of an entity.
 * Validation strictness increases content length requirements.
 */
export const descriptionFieldSchema = {
    fieldType: "description",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Minimum 10 characters
             */
            isString: true,
            minLength: 10
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Minimum 20 characters, maximum 5000 characters
             */
            required: true,
            isString: true,
            minLength: 20,
            maxLength: 5000
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Minimum 100 characters, maximum 10000 characters
             */
            required: true,
            isString: true,
            minLength: 100,
            maxLength: 10000
        }
    }
};
