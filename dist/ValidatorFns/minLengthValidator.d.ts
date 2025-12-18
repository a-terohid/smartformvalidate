import { ValidatorFn } from "../type";
/**
 * Validates that a string meets a specified minimum length.
 *
 * @param value The string to validate.
 * @param min The minimum required length.
 * @returns FieldError if the string is too short, otherwise null.
 */
export declare const minLengthValidator: ValidatorFn<string, number>;
