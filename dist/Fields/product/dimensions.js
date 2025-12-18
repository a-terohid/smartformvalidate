/**
 * Product Dimensions field schema.
 *
 * Description:
 * Captures the physical dimensions of a product.
 * Used for shipping, packaging, and inventory purposes.
 * Format: Length x Width x Height (e.g., 10x20x30).
 */
export const dimensionsFieldSchema = {
    fieldType: "dimensions",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Accepts any string for descriptive or approximate dimensions
             */
            isString: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Optional
             * - Standard format: allows decimals (e.g., 10.5x20.2x30.1)
             */
            isString: true,
            regex: /^\d+(\.\d+)?x\d+(\.\d+)?x\d+(\.\d+)?$/
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Only integers allowed (e.g., 10x20x30)
             * - Minimum length ensures reasonable input
             */
            required: true,
            isString: true,
            minLength: 5,
            regex: /^\d+x\d+x\d+$/
        }
    }
};
