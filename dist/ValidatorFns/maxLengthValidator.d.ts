import { ValidatorFn } from "../type";
/**
 * Validates that a string does not exceed a specified maximum length.
 *
 * @param value The string to validate.
 * @param max The maximum allowed length.
 * @returns FieldError if the string is too long, otherwise null.
 */
export declare const maxLengthValidator: ValidatorFn<string, number>;
