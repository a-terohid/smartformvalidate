/**
 * Tags field schema.
 *
 * Description:
 * Captures tags associated with an entity.
 * Can be either an array of strings or a comma-separated string.
 * Strictness increases the number of required tags and enforces format rules.
 */
export const tagsFieldSchema = {
    fieldType: "tags",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Minimum 1 item
             */
            minItems: 1
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Optional
             * - Can be string or array
             * - If array: 1–10 unique items
             */
            isString: true,
            minItems: 1,
            maxItems: 10,
            uniqueItems: true
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - 2–5 items
             * - Each tag must be at least 3 characters
             */
            required: true,
            minItems: 2,
            maxItems: 5,
            regex: /^([a-zA-Z0-9]{3,},?)+$/
        }
    }
};
