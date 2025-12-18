import { ValidatorFn } from "../type";
declare type CryptoNetwork = 'BTC' | 'ETH' | 'TRX' | string;
/**
 * isCryptoAddressValidator
 *
 * Description:
 * Validates a cryptocurrency wallet address for a specific network.
 * Network type can be provided directly or referenced from another form field.
 *
 * RuleConfig example:
 * { networkField: 'cryptoNetwork', addressType: 'BTC' }
 *
 * Supports:
 * - BTC: Bitcoin addresses (legacy & bech32)
 * - ETH: Ethereum addresses
 * - TRX: Tron addresses
 * - Unknown networks: only length validation (20–80 chars)
 */
export declare const isCryptoAddressValidator: ValidatorFn<string, {
    networkField?: string;
    addressType?: CryptoNetwork;
}>;
export {};
