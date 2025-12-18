import { ValidatorFn, FieldError } from "../type";

/**
 * Validates that the string does NOT contain any forbidden substrings or patterns.
 * 
 * @param value The string to validate.
 * @param forbidden An array of strings or RegExp patterns that must not appear in the value.
 * @returns FieldError if any forbidden element is found, otherwise null.
 */
export const mustExcludeValidator: ValidatorFn<string, (string | RegExp)[]> = (
    value, 
    forbidden
): FieldError | null => {
    if (typeof value !== 'string') return null;

    // Check for any forbidden string or RegExp matches
    const found = forbidden.filter(item => 
        typeof item === 'string' ? value.includes(item) : item.test(value)
    );

    if (found.length > 0) {
        return {
            rule: 'mustExclude',
            code: 'FORBIDDEN_ELEMENTS',
            message: `The input must not contain: ${found.join(', ')}.`,
            suggestion: 'Please remove any forbidden characters or sequences.'
        };
    }

    return null;
};