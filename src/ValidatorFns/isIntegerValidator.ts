import { ValidatorFn, FieldError } from "../type";

/**
 * Validates that a number is an integer (whole number).
 * @param value The number to validate
 * @param isInteger If true, enforce integer validation
 */
export const isIntegerValidator: ValidatorFn<number, boolean> = (
    value,
    isInteger
): FieldError | null => {
    if (isInteger && !Number.isInteger(value)) {
        return {
            rule: 'isInteger',
            code: 'NOT_INTEGER',
            message: 'Value must be a whole number.',
            suggestion: 'Please enter a number without decimal places.'
        };
    }
    return null;
};