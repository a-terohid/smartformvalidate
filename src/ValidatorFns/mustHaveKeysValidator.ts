import { ValidatorFn, FieldError } from "../type";

/**
 * mustHaveKeysValidator
 *
 * Description:
 * Ensures that an object contains all specified required keys.
 *
 * RuleConfig: string[] - list of required key names
 */
export const mustHaveKeysValidator: ValidatorFn<object, string[]> = (
    value,
    requiredKeys
): FieldError | null => {

    // Skip validation if value is not an object
    if (!value || typeof value !== 'object') return null;

    const valueKeys = Object.keys(value);
    const missingKeys = requiredKeys.filter(key => !valueKeys.includes(key));

    if (missingKeys.length > 0) {
        return {
            rule: 'mustHaveKeys',
            code: 'MISSING_REQUIRED_KEYS',
            message: `Object is missing required keys: ${missingKeys.join(', ')}.`,
            suggestion: `Include all mandatory keys specified in the configuration.`
        };
    }

    return null;
};