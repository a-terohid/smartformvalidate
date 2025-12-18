const SHIPPING_METHODS = ['Post', 'Courier', 'Express', 'In-Store Pickup', 'Freight'];
/**
 * Shipping Method field schema.
 *
 * Description:
 * Defines allowed shipping methods for orders.
 * Helps enforce business rules and ensures consistency in logistics processing.
 */
export const shippingMethodFieldSchema = {
    fieldType: "shippingMethod",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Any shipping method from the predefined list is allowed
             */
            isEnum: SHIPPING_METHODS
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Must match one of the allowed shipping methods
             */
            required: true,
            isEnum: SHIPPING_METHODS
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Restricted to fast shipping options only
             */
            required: true,
            isEnum: ['Express', 'Courier']
        }
    }
};
