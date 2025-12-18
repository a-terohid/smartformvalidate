import { ValidatorFn, FieldError } from "../type";

/**
 * isCreditCardValidator
 *
 * Description:
 * Validates whether a given value is a credit/debit card number.
 * Performs basic length check (13–19 digits) and prepares for Luhn algorithm validation.
 *
 * RuleConfig: boolean (true to enable validation)
 */
export const isCreditCardValidator: ValidatorFn = (
    value: any,
    ruleConfig: boolean,
    formData?: Record<string, any>
): FieldError | null => {

    // Skip validation if rule is disabled or value is not a string
    if (!ruleConfig || typeof value !== 'string') return null;

    // Normalize: remove all spaces
    const cleanValue = value.replace(/\s/g, '');

    // ------------------- Basic format check -------------------
    // Must contain only digits, 13–19 characters
    if (!/^\d{13,19}$/.test(cleanValue)) {
        return {
            rule: 'isCreditCardValid',
            code: 'INVALID_LENGTH',
            message: `Card number must be between 13 and 19 digits.`,
            suggestion: `Ensure the card number has the correct number of digits and contains only numbers.`
        };
    }

    // ------------------- Luhn algorithm check (optional) -------------------
    // Can be implemented here if you want full credit card validation

    return null;
};