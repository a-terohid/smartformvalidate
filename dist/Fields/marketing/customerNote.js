/**
 * Customer Note field schema.
 *
 * Description:
 * Stores optional notes or remarks about a customer.
 * Useful for internal comments, follow-ups, or context-specific information.
 */
export const customerNoteFieldSchema = {
    fieldType: "customerNote",
    defaultLevel: "soft",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Allows up to 1000 characters
             */
            isString: true,
            maxLength: 1000
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Optional
             * - Limits to 500 characters for standard notes
             */
            isString: true,
            maxLength: 500
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Optional but recommended
             * - Requires at least 10 characters
             * - Maximum 200 characters
             */
            isString: true,
            minLength: 10,
            maxLength: 200
        }
    }
};
