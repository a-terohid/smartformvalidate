import { ValidatorFn } from "../type";
/**
 * Validates that the string does NOT contain any forbidden substrings or patterns.
 *
 * @param value The string to validate.
 * @param forbidden An array of strings or RegExp patterns that must not appear in the value.
 * @returns FieldError if any forbidden element is found, otherwise null.
 */
export declare const mustExcludeValidator: ValidatorFn<string, (string | RegExp)[]>;
