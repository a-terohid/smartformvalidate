import { FieldSchema } from "../../type";

/**
 * Crypto Wallet Address field schema.
 *
 * Description:
 * This field stores the recipient or sender wallet address for a cryptocurrency transaction.
 * Validation depends on the selected crypto network.
 */
export const cryptoWalletAddressFieldSchema: FieldSchema = {
    fieldType: 'cryptoWalletAddress',
    defaultLevel: 'strict',
    rules: {
        // ------------------- Soft Level -------------------
        soft: { 
            /**
             * Soft validation:
             * - Optional
             * - Must be a string
             * - Minimum length of 20 characters
             */
            isString: true, 
            minLength: 20 
        },

        // ------------------- Normal Level -------------------
        normal: { 
            /**
             * Normal validation:
             * - Required
             * - Must be a string
             * - Must be a valid crypto address according to the selected network
             */
            required: true, 
            isString: true, 
            isCryptoAddress: { networkField: 'cryptoNetwork' } 
        },

        // ------------------- Strict Level -------------------
        strict: { 
            /**
             * Strict validation:
             * - Required
             * - Must be a string
             * - Minimum length of 30 characters
             * - Must be a valid crypto address according to the selected network
             */
            required: true, 
            isString: true, 
            minLength: 30,
            isCryptoAddress: { networkField: 'cryptoNetwork' } 
        }
    }
};