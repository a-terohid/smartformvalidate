import { ValidatorFn, FieldError } from "../type";

/**
 * isPhoneNumberValidator
 *
 * Description:
 * Validates that the value resembles a valid phone number.
 * Removes non-numeric characters (except '+') and checks numeric format and length.
 *
 * RuleConfig: 
 * - boolean: if true, validation is applied
 * - object: { minLength?: number, maxLength?: number }
 */
export const isPhoneNumberValidator: ValidatorFn = (
    value: any, 
    ruleConfig: { minLength?: number; maxLength?: number } | boolean, 
    formData?: Record<string, any>
): FieldError | null => {

    // Skip validation if disabled or empty
    if (!ruleConfig || !value) return null;

    const strValue = String(value);

    // Remove all non-numeric characters except '+'
    const cleanNumber = strValue.replace(/[^\d+]/g, '');

    // ------------------- Format Check -------------------
    if (!/^[\d+]+$/.test(cleanNumber)) {
        return {
            rule: 'isPhoneNumberValid',
            code: 'INVALID_CHARS',
            message: 'Phone number contains invalid characters.',
            suggestion: 'Use only digits and optional leading + for country code.'
        };
    }

    // ------------------- Length Check -------------------
    const minLength = typeof ruleConfig === 'object' && ruleConfig.minLength ? ruleConfig.minLength : 8;
    const maxLength = typeof ruleConfig === 'object' && ruleConfig.maxLength ? ruleConfig.maxLength : 15;

    if (cleanNumber.length < minLength || cleanNumber.length > maxLength) {
        return {
            rule: 'isPhoneNumberValid',
            code: 'INVALID_LENGTH',
            message: `Phone number length must be between ${minLength} and ${maxLength} digits.`,
            suggestion: 'Check the number of digits including country code if applicable.'
        };
    }

    return null;
};