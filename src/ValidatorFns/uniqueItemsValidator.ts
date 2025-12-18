import { ValidatorFn, FieldError } from "../type";

/**
 * Validates that all items in an array are unique.
 * Config is a boolean (true to enable uniqueness check).
 */
export const uniqueItemsValidator: ValidatorFn<any[], boolean> = (
    value, 
    isUnique
): FieldError | null => {
    if (isUnique && Array.isArray(value)) {
        const uniqueSet = new Set(value);
        if (uniqueSet.size !== value.length) {
            return {
                rule: 'uniqueItems',
                code: 'DUPLICATE_ITEMS',
                message: 'All items must be unique.',
                suggestion: 'Remove duplicate entries from the array.'
            };
        }
    }
    return null;
};