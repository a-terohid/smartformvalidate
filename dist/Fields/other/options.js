/**
 * optionsFieldSchema
 *
 * Field for specifying multiple options for an entity.
 * Soft: Can be a string (CSV).
 * Normal: Array with 2–20 unique items.
 * Strict: Array with 2–10 items, each following a specific format.
 */
export const optionsFieldSchema = {
    fieldType: "options",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Can be a string (comma-separated values)
             */
            isString: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Array of items
             * - Minimum 2 items, maximum 20 items
             * - Items must be unique
             */
            required: true,
            minItems: 2,
            maxItems: 20,
            uniqueItems: true
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - 2–10 items
             * - Each item must match the pattern (alphanumeric and spaces)
             */
            required: true,
            minItems: 2,
            maxItems: 10,
            regex: /^[a-zA-Z0-9\s]+$/
        }
    }
};
