import { ValidatorFn, FieldError } from "../type";

/**
 * isSocialIdValidator
 *
 * Description:
 * Validates that a social media username contains only letters, numbers, underscores, or periods.
 * Can enforce minimum and maximum length.
 *
 * RuleConfig: 
 * - boolean: if true, validation is applied
 * - object: { minLength?: number, maxLength?: number }
 */
export const isSocialIdValidator: ValidatorFn = (
    value: any, 
    ruleConfig: { minLength?: number; maxLength?: number } | boolean, 
    formData?: Record<string, any>
): FieldError | null => {

    if (!ruleConfig || !value) return null;

    const strValue = String(value);

    // ------------------- Format Check -------------------
    if (!/^[a-zA-Z0-9._]+$/.test(strValue)) {
        return {
            rule: 'isSocialIdValid',
            code: 'INVALID_CHARS',
            message: 'Username contains invalid characters.',
            suggestion: 'Use only letters, numbers, underscores, or periods.'
        };
    }

    // ------------------- Length Check -------------------
    const min = typeof ruleConfig === 'object' && ruleConfig.minLength ? ruleConfig.minLength : 5;
    const max = typeof ruleConfig === 'object' && ruleConfig.maxLength ? ruleConfig.maxLength : 30;

    if (strValue.length < min || strValue.length > max) {
        return {
            rule: 'isSocialIdValid',
            code: 'INVALID_LENGTH',
            message: `Username length must be between ${min} and ${max} characters.`,
            suggestion: 'Adjust the username length to meet the requirements.'
        };
    }

    return null;
};