import { ValidatorFn } from "../type";
/**
 * Validates that the current field's value matches the value of a specified target field.
 * Usage in schema: { isSameAs: 'targetFieldName' }
 *
 * @param value The value of the current field being validated.
 * @param targetFieldName The key of the field to compare against (e.g., 'password').
 * @param formData The complete form data object, used to access the target field's value.
 * @returns FieldError if values do not match, otherwise null.
 */
export declare const isSameAsValidator: ValidatorFn;
