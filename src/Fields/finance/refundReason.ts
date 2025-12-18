import { FieldSchema } from "../../type";

/**
 * Refund Reason field schema.
 *
 * Description:
 * This field stores the reason for a refund and can be required or optional
 * depending on the payment status.
 */
export const refundReasonFieldSchema: FieldSchema = {
    fieldType: 'refundReason',
    defaultLevel: 'soft',
    rules: {
        // ------------------- Soft Level -------------------
        soft: { 
            /**
             * Soft validation:
             * - Optional
             * - Minimum length of 5 characters
             */
            isString: true, 
            minLength: 5 
        },

        // ------------------- Normal Level -------------------
        normal: { 
            /**
             * Normal validation:
             * - Required if paymentStatus equals 'Refunded'
             * - Minimum length 10, maximum length 250
             */
            isString: true, 
            minLength: 10, 
            maxLength: 250,
            requiredIf: { field: 'paymentStatus', value: 'Refunded' }
        },

        // ------------------- Strict Level -------------------
        strict: { 
            /**
             * Strict validation:
             * - Always required
             * - Minimum length 20, maximum length 150
             */
            required: true, 
            isString: true, 
            minLength: 20, 
            maxLength: 150
        }
    }
};