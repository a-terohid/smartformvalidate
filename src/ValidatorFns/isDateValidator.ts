import { ValidatorFn, FieldError } from "../type";

/**
 * Validates that a string can be parsed into a valid Date object.
 * Config is a boolean (true to enable validation).
 */
export const isDateValidator: ValidatorFn<string, boolean> = (value): FieldError | null => {
    if (typeof value !== 'string' || value.trim().length === 0) return null;

    const date = new Date(value);

    if (isNaN(date.getTime())) {
        return {
            rule: 'isDate',
            code: 'INVALID_DATE',
            message: 'Input must be a valid date.',
            suggestion: 'Please enter the date in a recognized format (e.g., YYYY-MM-DD).'
        };
    }

    return null;
};