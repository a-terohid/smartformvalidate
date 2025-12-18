/**
 * commentsFieldSchema
 *
 * Field representing comments associated with an entity.
 * Soft: Optional, array of any items.
 * Normal: Array with up to 100 items.
 * Strict: Array of strings, each 2–500 characters.
 */
export const commentsFieldSchema = {
    fieldType: "comments",
    defaultLevel: "soft",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Must be an array
             */
            isArray: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Optional
             * - Array with maximum 100 items
             */
            isArray: true,
            maxItems: 100
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Array of strings
             * - Each string must be 2–500 characters
             */
            isArray: true,
            itemSchema: { isString: true, minLength: 2, maxLength: 500 }
        }
    }
};
