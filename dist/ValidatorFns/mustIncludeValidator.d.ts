import { ValidatorFn } from "../type";
/**
 * Validates that the string contains all required substrings or matches all required patterns.
 *
 * @param value The string to validate.
 * @param requirements An array of strings or RegExp patterns that must appear in the value.
 * @returns FieldError if any required element is missing, otherwise null.
 */
export declare const mustIncludeValidator: ValidatorFn<string, (string | RegExp)[]>;
