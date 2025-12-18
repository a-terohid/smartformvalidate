import { FieldSchema } from "../../type";

/**
 * Crypto Network field schema.
 *
 * Description:
 * This field stores the blockchain network used for a cryptocurrency transaction.
 */
const CRYPTO_NETWORKS = ['BTC', 'ETH', 'TRX', 'SOL', 'USDT-ERC20', 'USDT-TRC20'];

export const cryptoNetworkFieldSchema: FieldSchema = {
    fieldType: 'cryptoNetwork',
    defaultLevel: 'strict',
    rules: {
        // ------------------- Soft Level -------------------
        soft: { 
            /**
             * Soft validation:
             * - Optional
             * - Must be one of the allowed crypto networks
             */
            isEnum: CRYPTO_NETWORKS 
        },

        // ------------------- Normal Level -------------------
        normal: { 
            /**
             * Normal validation:
             * - Required
             * - Must be one of the allowed crypto networks
             */
            required: true, 
            isEnum: CRYPTO_NETWORKS 
        },

        // ------------------- Strict Level -------------------
        strict: { 
            /**
             * Strict validation:
             * - Required
             * - Must be one of the top 3 main networks (BTC, ETH, TRX)
             */
            required: true, 
            isEnum: CRYPTO_NETWORKS.slice(0, 3) 
        }
    }
};