/**
 * Preferred Products field schema.
 *
 * Description:
 * Represents a list of products preferred or selected by the user.
 * This field is commonly used for personalization, recommendations,
 * and targeted marketing workflows.
 */
export const preferredProductsFieldSchema = {
    fieldType: "preferredProducts",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Must be an array
             * - At least one item if provided
             */
            isArray: true,
            minItems: 1
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Must be an array
             * - Limited number of selectable products
             * - Duplicate selections are not allowed
             */
            required: true,
            isArray: true,
            minItems: 1,
            maxItems: 5,
            uniqueItems: true
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be an array
             * - Enforces a focused selection
             * - Suitable for recommendation engines or premium segmentation
             */
            required: true,
            isArray: true,
            minItems: 2,
            maxItems: 3,
            uniqueItems: true
        }
    }
};
