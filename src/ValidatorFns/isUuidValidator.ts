import { ValidatorFn, FieldError } from "../type";

/**
 * isUuidValidator
 *
 * Description:
 * Validates that the given value is a valid UUID (version 4) string.
 *
 * RuleConfig: boolean - if true, validation is applied
 */
export const isUuidValidator: ValidatorFn = (
    value: any, 
    ruleConfig: boolean, 
    formData?: Record<string, any>
): FieldError | null => {

    // Skip validation if rule is disabled or value is not a string
    if (!ruleConfig || typeof value !== 'string') return null;

    // UUID v4 regex pattern
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    // Validation check
    if (!uuidRegex.test(value)) {
        return {
            rule: 'isUuidValid',
            code: 'INVALID_UUID_FORMAT',
            message: `The identifier must be in standard UUID format (e.g., xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx).`,
            suggestion: `Verify that the UUID follows the correct format.`
        };
    }

    return null;
};