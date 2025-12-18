import { FieldSchema } from "../../type";

/**
 * Refund Amount field schema.
 *
 * Description:
 * This field stores the amount to be refunded for an order or payment.
 */
export const refundAmountFieldSchema: FieldSchema = {
    fieldType: 'refundAmount',
    defaultLevel: 'normal',
    rules: {
        // ------------------- Soft Level -------------------
        soft: { 
            /**
             * Soft validation:
             * - Optional
             * - Must be a number
             * - Minimum value 0
             */
            isNumber: true, 
            minNumber: 0 
        },

        // ------------------- Normal Level -------------------
        normal: { 
            /**
             * Normal validation:
             * - Required
             * - Must be a number
             * - Minimum value 0.01
             */
            required: true, 
            isNumber: true, 
            minNumber: 0.01 
        },

        // ------------------- Strict Level -------------------
        strict: { 
            /**
             * Strict validation:
             * - Required
             * - Must be a number
             * - Minimum value 1
             */
            required: true, 
            isNumber: true, 
            minNumber: 1 
        }
    }
};