import { ValidatorFn, FieldError } from "../type";

/**
 * Validates that the string contains all required substrings or matches all required patterns.
 * 
 * @param value The string to validate.
 * @param requirements An array of strings or RegExp patterns that must appear in the value.
 * @returns FieldError if any required element is missing, otherwise null.
 */
export const mustIncludeValidator: ValidatorFn<string, (string | RegExp)[]> = (
    value, 
    requirements
): FieldError | null => {
    if (typeof value !== 'string') return null;

    // Find any missing required elements
    const missing = requirements.filter(req => 
        typeof req === 'string' ? !value.includes(req) : !req.test(value)
    );

    if (missing.length > 0) {
        return {
            rule: 'mustInclude',
            code: 'MISSING_ELEMENTS',
            message: `The input must include: ${missing.join(', ')}.`,
            suggestion: 'Please ensure all required elements or patterns are present.'
        };
    }

    return null;
};