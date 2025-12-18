/**
 * Product Color field schema.
 *
 * Description:
 * Defines the color of a product.
 * Can accept names or hex codes depending on validation level.
 */
export const colorFieldSchema = {
    fieldType: "color",
    defaultLevel: "soft",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Any string is accepted
             */
            isString: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Optional
             * - Must be a string
             * - Can be a color name or a hex code (e.g., #FFFFFF)
             */
            isString: true,
            regex: /^([a-zA-Z]+|#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3}))$/
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Only allows predefined standard colors
             */
            required: true,
            isEnum: ["Red", "Blue", "Green", "Black", "White", "Silver", "Gold"]
        }
    }
};
