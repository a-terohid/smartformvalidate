import { ValidatorFn, FieldError } from "../type";

/**
 * isEnumValidator
 *
 * Description:
 * Validates that the value is one of the allowed predefined values (enum check).
 *
 * RuleConfig: array of allowed strings or boolean
 */
export const isEnumValidator: ValidatorFn = (
    value: any, 
    allowedValues: string[] | boolean,
    formData?: Record<string, any>
): FieldError | null => {

    // Skip if rule is disabled, not an array, or no value provided
    if (!Array.isArray(allowedValues) || allowedValues.length === 0 || value === undefined || value === null) {
        return null;
    }

    const strValue = String(value);

    if (!allowedValues.includes(strValue)) {
        return {
            rule: 'isEnumValue',
            code: 'INVALID_ENUM',
            message: `The value is not one of the allowed options.`,
            suggestion: `Please select one of the following: ${allowedValues.join(', ')}.`
        };
    }

    return null;
};