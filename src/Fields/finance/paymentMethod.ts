import { FieldSchema } from "../../type";

/**
 * Payment Method field schema.
 *
 * Represents the method of payment. Validation levels enforce progressively stricter rules.
 */
const PAYMENT_METHODS = ['Card', 'Cash', 'Wallet', 'BankTransfer', 'Crypto'];

export const paymentMethodFieldSchema: FieldSchema = {
    fieldType: 'paymentMethod',
    defaultLevel: 'normal',
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Value must be one of the allowed payment methods
             */
            isEnum: PAYMENT_METHODS
        },

        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required field
             * - Must be one of the first four methods: Card, Cash, Wallet, BankTransfer
             */
            required: true,
            isEnum: PAYMENT_METHODS.slice(0, 4)
        },

        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required field
             * - Only digital/traceable methods allowed: Card or BankTransfer
             */
            required: true,
            isEnum: ['Card', 'BankTransfer']
        }
    }
};