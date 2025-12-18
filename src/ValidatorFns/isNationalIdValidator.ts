import { ValidatorFn, FieldError } from "../type";

/**
 * isNationalIdValidator
 *
 * Description:
 * Validates a national ID (e.g., Iranian National ID) by length and check-digit algorithm.
 * Currently, only basic format (10 digits) is validated.
 *
 * RuleConfig: boolean - if true, validation is applied
 */
export const isNationalIdValidator: ValidatorFn = (
    value: any, 
    ruleConfig: boolean, 
    formData?: Record<string, any>
): FieldError | null => {

    if (!ruleConfig || !value) return null;

    const strValue = String(value).replace(/[\s\-]/g, ''); // Remove spaces/dashes

    // ------------------- Format Check -------------------
    // Example: Iranian National ID must be exactly 10 digits
    if (!/^\d{10}$/.test(strValue)) {
        return {
            rule: 'isNationalIdValidator',
            code: 'INVALID_FORMAT',
            message: 'National ID must be a 10-digit number.',
            suggestion: 'Enter 10 consecutive digits without spaces or dashes.'
        };
    }

    // ------------------- TODO: Check-digit validation -------------------
    // Implement check-digit algorithm if needed

    return null;
};