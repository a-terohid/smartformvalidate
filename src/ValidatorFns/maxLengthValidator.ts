import { ValidatorFn, FieldError } from "../type";

/**
 * Validates that a string does not exceed a specified maximum length.
 *
 * @param value The string to validate.
 * @param max The maximum allowed length.
 * @returns FieldError if the string is too long, otherwise null.
 */
export const maxLengthValidator: ValidatorFn<string, number> = (value, max): FieldError | null => {
    if (typeof value === 'string' && value.length > max) {
        return {
            rule: 'maxLength',
            code: 'TOO_LONG',
            message: `Maximum ${max} characters allowed.`,
            suggestion: `Please remove ${value.length - max} character(s).`
        };
    }
    return null;
};