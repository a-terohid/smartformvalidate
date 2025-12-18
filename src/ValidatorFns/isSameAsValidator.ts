import { ValidatorFn, FieldError } from "../type";

/**
 * Validates that the current field's value matches the value of a specified target field.
 * Usage in schema: { isSameAs: 'targetFieldName' }
 * 
 * @param value The value of the current field being validated.
 * @param targetFieldName The key of the field to compare against (e.g., 'password').
 * @param formData The complete form data object, used to access the target field's value.
 * @returns FieldError if values do not match, otherwise null.
 */
export const isSameAsValidator: ValidatorFn = (
    value: any, 
    targetFieldName: string, 
    formData?: Record<string, any>
): FieldError | null => {

    // Skip validation if formData or target field name is missing
    if (!formData || typeof targetFieldName !== 'string') return null;

    const targetValue = formData[targetFieldName];

    // Strict equality check for exact match
    if (value !== targetValue) {
        return {
            rule: 'isSameAs',
            code: 'NOT_SAME',
            message: `This field must match the value of '${targetFieldName}'.`,
            suggestion: `Ensure this field exactly matches '${targetFieldName}'.`
        };
    }

    return null;
};