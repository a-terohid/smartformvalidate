import { ValidatorFn, FieldError } from "../type";

/**
 * isObjectValidator
 *
 * Description:
 * Validates that the provided value is a plain object.
 * Excludes null, undefined, and arrays.
 *
 * RuleConfig: boolean - if true, the validation is applied
 */
export const isObjectValidator: ValidatorFn<any, boolean> = (
    value
): FieldError | null => {

    // Skip validation if value is null or undefined
    if (value === null || value === undefined) return null;

    const isObject = typeof value === 'object' && !Array.isArray(value);

    if (!isObject) {
        return {
            rule: 'isObject',
            code: 'INVALID_OBJECT',
            message: 'Value must be a valid object.',
            suggestion: 'Provide data in key-value format.'
        };
    }

    return null;
};