import { ValidatorFn, FieldError } from "../type";

/**
 * isStringValidator
 *
 * Description:
 * Validates that the value is a string.
 *
 * RuleConfig: boolean - if true, validation is applied
 */
export const isStringValidator: ValidatorFn<any, boolean> = (
    value
): FieldError | null => {

    if (typeof value !== 'string') {
        return {
            rule: 'isString',
            code: 'NOT_A_STRING',
            message: 'Input must be a valid string.',
            suggestion: 'Please provide a string value.'
        };
    }

    return null;
};