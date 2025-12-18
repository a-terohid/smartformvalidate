/**
 * Validates that a string meets a specified minimum length.
 *
 * @param value The string to validate.
 * @param min The minimum required length.
 * @returns FieldError if the string is too short, otherwise null.
 */
export const minLengthValidator = (value, min) => {
    if (typeof value === 'string' && value.length < min) {
        return {
            rule: 'minLength',
            code: 'TOO_SHORT',
            message: `Minimum ${min} characters required.`,
            suggestion: `Please add ${min - value.length} more character(s).`
        };
    }
    return null;
};
