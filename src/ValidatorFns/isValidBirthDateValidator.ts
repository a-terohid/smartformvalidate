import { FieldError, ValidatorFn } from "../type";

/**
 * isValidBirthDateValidator
 *
 * Description:
 * Validates that a date is correctly formatted and optionally within age constraints.
 *
 * RuleConfig example:
 * { format?: string, maxAge?: number, minAge?: number }
 */
export const isValidBirthDateValidator: ValidatorFn<
    string,
    { format?: string; maxAge?: number; minAge?: number } | boolean
> = (value, ruleConfig, formData): FieldError | null => {

    if (!ruleConfig || !value) return null;

    const date = new Date(value);

    // Check if the date is valid
    if (isNaN(date.getTime())) {
        return {
            rule: 'isDateValid',
            code: 'INVALID_DATE',
            message: `The date format is invalid.`,
            suggestion: `Please use the YYYY-MM-DD format.`
        };
    }

    const today = new Date();
    const age = (today.getTime() - date.getTime()) / (365.25 * 24 * 60 * 60 * 1000);

    // Check minimum age
    if (typeof ruleConfig === 'object' && ruleConfig.minAge !== undefined && age < ruleConfig.minAge) {
        return {
            rule: 'isDateValid',
            code: 'TOO_YOUNG',
            message: `You must be at least ${ruleConfig.minAge} years old.`,
            suggestion: `Check your birth date.`
        };
    }

    // Check maximum age
    if (typeof ruleConfig === 'object' && ruleConfig.maxAge !== undefined && age > ruleConfig.maxAge) {
        return {
            rule: 'isDateValid',
            code: 'TOO_OLD',
            message: `The birth date is impossibly old (over ${ruleConfig.maxAge} years).`,
            suggestion: `Check your birth date.`
        };
    }

    return null;
};