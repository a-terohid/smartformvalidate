import { ValidatorFn, FieldError } from "../type";

/**
 * isTimezoneValidator
 *
 * Description:
 * Validates that a given value is a proper IANA timezone string.
 *
 * Soft / Normal / Strict:
 * - Applied if ruleConfig is true
 * - Must be a string in the format "Continent/City" or "Region/City"
 *   Examples: "Asia/Tehran", "America/New_York", "Europe/London"
 * - Maximum length: 50 characters
 */
export const isTimezoneValidator: ValidatorFn = (
	value: any,
	ruleConfig: boolean,
	formData?: Record<string, any>
): FieldError | null => {

	// Skip validation if the rule is disabled or value is not a string
	if (!ruleConfig || typeof value !== 'string') return null;

	// Regex to match standard IANA timezone format
	const timezoneRegex = /^[A-Za-z_]+\/[A-Za-z0-9_]+$/;

	if (!timezoneRegex.test(value) || value.length > 50) {
		return {
			rule: 'isTimezoneValid',
			code: 'INVALID_FORMAT',
			message: `Timezone must be a valid IANA timezone string (e.g., "Asia/Tehran").`,
			suggestion: `Provide a standard timezone name following the "Region/City" format.`
		};
	}

	return null;
};