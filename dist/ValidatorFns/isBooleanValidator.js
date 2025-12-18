/**
 * isBooleanValidator
 *
 * Description:
 * Validates that the given value is a boolean (true or false).
 *
 * RuleConfig: boolean - if true, validation is applied
 */
export const isBooleanValidator = (value, ruleConfig) => {
    if (!ruleConfig)
        return null;
    if (typeof value !== 'boolean') {
        return {
            rule: 'isBoolean',
            code: 'INVALID_BOOLEAN',
            message: 'Value must be either true or false.',
            suggestion: 'Provide a valid boolean value.'
        };
    }
    return null;
};
