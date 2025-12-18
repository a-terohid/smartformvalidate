import { ValidatorFn, FieldError } from "../type";

/**
 * Validates that the input can be parsed as a finite number.
 * @param value The value to validate
 * @param ruleConfig Can be true (ignored in logic)
 */
export const isNumberValidator: ValidatorFn<any, boolean> = (
    value
): FieldError | null => {
    const num = typeof value === 'string' ? parseFloat(value) : value;

    if (typeof num !== 'number' || !isFinite(num)) {
        return {
            rule: 'isNumber',
            code: 'NOT_A_NUMBER',
            message: 'Input must be a valid number.',
            suggestion: 'Please enter a valid numeric value.'
        };
    }

    return null;
};