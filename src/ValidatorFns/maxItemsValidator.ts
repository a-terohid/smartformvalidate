import { ValidatorFn, FieldError } from "../type";

/**
 * Validates that an array does not exceed the maximum number of items.
 * @param value The array to check
 * @param max Maximum allowed number of items
 */
export const maxItemsValidator: ValidatorFn<any[], number> = (
    value, 
    max
): FieldError | null => {
    if (Array.isArray(value) && value.length > max) {
        return {
            rule: 'maxItems',
            code: 'TOO_MANY_ITEMS',
            message: `Select at most ${max} items.`,
            suggestion: `Please remove ${value.length - max} item(s) to meet the limit.`
        };
    }
    return null;
};