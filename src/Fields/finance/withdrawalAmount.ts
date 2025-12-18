import { FieldSchema } from "../../type";

/**
 * Withdrawal Amount field schema.
 *
 * Description:
 * This field stores the amount a user wants to withdraw.
 */
export const withdrawalAmountFieldSchema: FieldSchema = {
    fieldType: 'withdrawalAmount',
    defaultLevel: 'strict',
    rules: {
        // ------------------- Soft Level -------------------
        soft: { 
            /**
             * Soft validation:
             * - Optional
             * - Must be a number
             * - Minimum value 1
             */
            isNumber: true, 
            minNumber: 1 
        },

        // ------------------- Normal Level -------------------
        normal: { 
            /**
             * Normal validation:
             * - Required
             * - Must be a number
             * - Minimum value 10
             */
            required: true, 
            isNumber: true, 
            minNumber: 10 
        },

        // ------------------- Strict Level -------------------
        strict: { 
            /**
             * Strict validation:
             * - Required
             * - Must be a number
             * - Minimum withdrawal amount: 100
             * - Maximum should not exceed user's balance (optional, needs a dynamic validator)
             */
            required: true, 
            isNumber: true, 
            minNumber: 100,
            // maxNumber: { field: 'userBalance' } 
        }
    }
};