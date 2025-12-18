import { ValidatorFn } from "../type";

/**
 * Checks if a field has a value (not null, undefined, empty string, or empty array).
 * Config is a boolean indicating if the field is required.
 */
export const requiredValidator: ValidatorFn<any, boolean> = (value, isRequired) => {
    if (!isRequired) return null;

    const isEmpty =
        value === null ||
        value === undefined ||
        (typeof value === 'string' && value.trim() === '') ||
        (Array.isArray(value) && value.length === 0);

    if (isEmpty) {
        return {
            rule: 'required',
            code: 'FIELD_REQUIRED',
            message: 'This field is required.',
            suggestion: 'Please provide a value for this field.'
        };
    }

    return null;
};