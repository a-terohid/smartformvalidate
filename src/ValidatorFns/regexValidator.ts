import { ValidatorFn } from "../type";

/**
 * Checks if the string value matches the provided regular expression pattern.
 * Config is the RegExp object or a string pattern.
 */
export const regexValidator: ValidatorFn<string, RegExp | string> = (value, patternConfig) => {
    if (typeof value !== 'string' || value.length === 0) {
        return null; 
    }

    let pattern: RegExp;
    if (typeof patternConfig === 'string') {
        pattern = new RegExp(patternConfig);
    } else {
        pattern = patternConfig;
    }

    if (!pattern.test(value)) {
        return {
            rule: 'regex',
            code: 'INVALID_FORMAT',
            message: 'Invalid format.',
            suggestion: 'Please enter the input according to the expected pattern.'
        };
    }
    return null;
};