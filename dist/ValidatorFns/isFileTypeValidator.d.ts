import { ValidatorFn } from "../type";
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
export declare const isFileTypeValidator: ValidatorFn;
