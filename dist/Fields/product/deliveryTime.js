/**
 * Delivery Time field schema.
 *
 * Description:
 * Specifies the estimated delivery time for a product or order.
 * Useful for customer information, logistics planning, and SLA enforcement.
 */
export const deliveryTimeFieldSchema = {
    fieldType: "deliveryTime",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Any string allowed
             */
            isString: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Should be a descriptive string
             * - Example: "3 to 5 working days"
             */
            required: true,
            isString: true,
            minLength: 5,
            maxLength: 50,
            regex: /^[a-zA-Z0-9\s\-]+$/
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must follow precise format: "X-Y Days" or "X-Y Hours"
             */
            required: true,
            isString: true,
            regex: /^\d+-\d+\s(Days|Hours)$/
        }
    }
};
