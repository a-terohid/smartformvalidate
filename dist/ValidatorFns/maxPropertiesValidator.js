/**
 * maxPropertiesValidator
 *
 * Description:
 * Ensures that an object does not exceed a specified maximum number of properties.
 *
 * RuleConfig: number - maximum allowed properties
 */
export const maxPropertiesValidator = (value, max) => {
    // Skip validation if value is not an object
    if (!value || typeof value !== 'object')
        return null;
    const keysCount = Object.keys(value).length;
    if (keysCount > max) {
        return {
            rule: 'maxProperties',
            code: 'TOO_MANY_PROPERTIES',
            message: `Object cannot have more than ${max} properties.`,
            suggestion: `Remove ${keysCount - max} extra fields to comply with the limit.`
        };
    }
    return null;
};
