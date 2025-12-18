import { ValidatorFn, FieldError } from "../type";

/**
 * Validates that an array has at least the minimum number of items.
 * @param value The array to check
 * @param min Minimum required number of items
 */
export const minItemsValidator: ValidatorFn<any[], number> = (
    value,
    min
): FieldError | null => {
    if (Array.isArray(value) && value.length < min) {
        return {
            rule: 'minItems',
            code: 'NOT_ENOUGH_ITEMS',
            message: `Select at least ${min} items.`,
            suggestion: `Please add ${min - value.length} more item(s) to meet the minimum requirement.`
        };
    }
    return null;
};