import { ValidatorFn, FieldError } from "../type";

/**
 * isIbanValidator
 *
 * Description:
 * Validates whether a given value is a syntactically correct IBAN (International Bank Account Number).
 * Performs basic format checks (country code + alphanumeric sequence) and removes spaces.
 *
 * RuleConfig: boolean (true to enable validation)
 */
export const isIbanValidator: ValidatorFn = (
    value: any,
    ruleConfig: boolean,
    formData?: Record<string, any>
): FieldError | null => {

    // Skip validation if rule is disabled or value is not a string
    if (!ruleConfig || typeof value !== 'string') return null;

    // Normalize: remove spaces and uppercase
    const iban = value.toUpperCase().replace(/\s/g, '');

    // ------------------- Basic IBAN format check -------------------
    // Must start with 2 letters (country code) followed by 2–32 alphanumeric characters
    if (!/^[A-Z]{2}[0-9A-Z]{2,32}$/.test(iban)) {
        return {
            rule: 'isIbanValid',
            code: 'INVALID_FORMAT',
            message: `IBAN must start with a 2-letter country code and contain valid characters.`,
            suggestion: `Check the country code, length, and allowed characters.`
        };
    }

    // Optionally: further checksum or length checks can be added here

    return null;
};