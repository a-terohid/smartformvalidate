import { ValidatorFn } from "../type";
/**
 * Validates that a number is greater than or equal to a minimum value.
 * @param value The number to validate
 * @param min The minimum allowed value
 * Assumes `value` is already a number (e.g., after running isNumberValidator).
 */
export declare const minNumberValidator: ValidatorFn<number, number>;
