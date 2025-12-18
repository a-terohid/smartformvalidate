import { FieldSchema } from "../../type";

/**
 * Deposit Amount field schema.
 *
 * Description:
 * This field stores the amount a user wants to deposit.
 */
export const depositAmountFieldSchema: FieldSchema = {
    fieldType: 'depositAmount',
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
             * - Minimum value 50
             * - Maximum value 1,000,000 (adjustable based on business rules)
             */
            required: true, 
            isNumber: true, 
            minNumber: 50, 
            maxNumber: 1000000 
        }
    }
};