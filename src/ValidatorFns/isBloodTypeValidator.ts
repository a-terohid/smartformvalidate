import { ValidatorFn, FieldError } from "../type";

/**
 * isBloodTypeValidator
 *
 * Description:
 * Validates that a value is a standard blood type.
 *
 * RuleConfig: boolean - if true, validation is applied
 */
const validBloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export const isBloodTypeValidator: ValidatorFn = (
    value: any, 
    ruleConfig: boolean, 
    formData?: Record<string, any>
): FieldError | null => {

    if (!ruleConfig || !value) return null;

    const normalizedValue = String(value).toUpperCase().trim();

    if (!validBloodTypes.includes(normalizedValue)) {
        return {
            rule: 'isBloodType',
            code: 'INVALID_BLOOD_TYPE',
            message: 'The value is not a valid blood type.',
            suggestion: 'Enter a standard blood type (e.g., A+, O-).'
        };
    }

    return null; 
};