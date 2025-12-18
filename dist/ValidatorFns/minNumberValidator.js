/**
 * Validates that a number is greater than or equal to a minimum value.
 * @param value The number to validate
 * @param min The minimum allowed value
 * Assumes `value` is already a number (e.g., after running isNumberValidator).
 */
export const minNumberValidator = (value, min) => {
    if (typeof value !== 'number')
        return null;
    if (value < min) {
        return {
            rule: 'min',
            code: 'BELOW_MIN_VALUE',
            message: `Value must be at least ${min}.`,
            suggestion: `Please enter a number greater than or equal to ${min}.`
        };
    }
    return null;
};
