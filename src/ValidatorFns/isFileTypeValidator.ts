import { ValidatorFn, FieldError } from "../type";

/**
 * isFileTypeValidator
 *
 * Description:
 * Validates that a file path or URL ends with one of the allowed extensions.
 *
 * RuleConfig:
 * - boolean: if false, validation is skipped
 * - object: { allowedExtensions: string[] } - list of allowed file extensions
 */
export const isFileTypeValidator: ValidatorFn = (
    value: any,
    ruleConfig: { allowedExtensions: string[] } | boolean,
    formData?: Record<string, any>
): FieldError | null => {

    // Skip validation if ruleConfig is falsy or value is not a string
    if (!ruleConfig || typeof value !== 'string') return null;

    // Extract allowed extensions
    const config = typeof ruleConfig === 'object' ? ruleConfig : { allowedExtensions: [] };
    const allowed = config.allowedExtensions || [];
    const strValue = value.toLowerCase();

    // Check if file ends with one of the allowed extensions
    const isValidExtension = allowed.some(ext => strValue.endsWith(`.${ext.toLowerCase()}`));

    if (!isValidExtension) {
        return {
            rule: 'isFileType',
            code: 'INVALID_EXTENSION',
            message: `File must be one of the following types: ${allowed.join(', ')}.`,
            suggestion: `Upload a file with a correct extension.`
        };
    }

    return null;
};