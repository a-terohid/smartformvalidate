import { ValidatorFn } from "../type";
/**
 * minDateValidator
 *
 * Validates that a given date string is not before the minimum allowed date.
 * Config examples: '2020-01-01', 'today', '6_months_from_now'
 */
export declare const minDateValidator: ValidatorFn<string, string>;
