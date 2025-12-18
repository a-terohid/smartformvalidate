const STOCK_STATUS_OPTIONS = ['InStock', 'OutOfStock', 'PreOrder', 'Discontinued'];
/**
 * Stock Status field schema.
 *
 * Description:
 * Represents the current availability state of a product.
 * Used for inventory tracking, order management, and storefront display.
 */
export const stockStatusFieldSchema = {
    fieldType: "stockStatus",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Must match one of the predefined stock status options
             */
            isEnum: STOCK_STATUS_OPTIONS
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Accepts all defined stock statuses
             */
            required: true,
            isEnum: STOCK_STATUS_OPTIONS
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Limited to the two core statuses: InStock and OutOfStock
             * - Suitable for critical inventory and reporting systems
             */
            required: true,
            isEnum: ['InStock', 'OutOfStock']
        }
    }
};
