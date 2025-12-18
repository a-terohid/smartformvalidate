/**
 * Validates that a number does not exceed a maximum value.
 * @param value The number to validate
 * @param max The maximum allowed value
 */
export const maxNumberValidator = (value, max) => {
    if (typeof value !== 'number')
        return null;
    if (value > max) {
        return {
            rule: 'max',
            code: 'ABOVE_MAX_VALUE',
            message: `Value must be at most ${max}.`,
            suggestion: `Please enter a number less than or equal to ${max}.`
        };
    }
    return null;
};
