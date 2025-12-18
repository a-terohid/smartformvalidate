import { ValidatorFn, FieldError } from "../type";

type CryptoNetwork = 'BTC' | 'ETH' | 'TRX' | string;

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
export const isCryptoAddressValidator: ValidatorFn<
	string, 
	{ networkField?: string; addressType?: CryptoNetwork }
> = (value, config, formData): FieldError | null => {

	if (!config || typeof config !== 'object' || !value) return null;

	// Determine network type from config or a referenced form field
	let networkType: string | undefined = config.addressType;

	if (config.networkField && formData) {
		const fieldValue = formData[config.networkField as keyof typeof formData];
		if (fieldValue !== undefined && fieldValue !== null) {
			networkType = String(fieldValue).toUpperCase();
		}
	}

	if (!networkType) return null; // Cannot validate without network type

	const strValue = value.trim();

	// Predefined regex patterns for supported networks
	const regexMap: Record<CryptoNetwork, RegExp> = {
		BTC: /^(bc1|[13])[a-zA-Z0-9]{25,34}$/,
		ETH: /^0x[a-fA-F0-9]{40}$/,
		TRX: /^T[A-Za-z0-9]{33}$/,
		'': /.*/ // fallback for unknown networks
	};

	const regex: RegExp | undefined = networkType in regexMap
		? regexMap[networkType as keyof typeof regexMap]
		: undefined;

	// Validate against network regex
	if (regex && !regex.test(strValue)) {
		return {
			rule: 'isCryptoAddressValid',
			code: 'INVALID_ADDRESS',
			message: `The address is not a valid format for the ${networkType} network.`,
			suggestion: `Ensure you have selected the correct network and pasted the full address.`
		};
	}

	// For unknown networks, only length is validated
	if (!regex && (strValue.length < 20 || strValue.length > 80)) {
		return {
			rule: 'isCryptoAddressValid',
			code: 'GENERAL_INVALID_LENGTH',
			message: `Address length is invalid.`,
			suggestion: `Check the address length for ${networkType}.`
		};
	}

	return null;
};