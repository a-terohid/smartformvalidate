import { ValidatorFn, FieldError } from "../type";

/**
 * isUrlValidator
 *
 * Description:
 * Validates that the given value is a syntactically valid URL.
 *
 * RuleConfig: boolean - if true, validation is applied
 */
export const isUrlValidator: ValidatorFn = (
    value: any,
    ruleConfig: boolean,
    formData?: Record<string, any>
): FieldError | null => {

    // Skip validation if rule is not enabled or value is falsy
    if (!ruleConfig || !value) return null;

    // URL regex (supports http(s):// and www prefixes)
    const urlRegex = /^(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9]+\.[^\s]{2,}|www\.[a-zA-Z0-9]+\.[^\s]{2,})/;

    if (!urlRegex.test(String(value))) {
        return {
            rule: 'isUrlValid',
            code: 'INVALID_URL',
            message: `The value is not a valid web address (URL).`,
            suggestion: `Ensure the address includes http:// or https://.`
        };
    }

    return null;
};