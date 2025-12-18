import { ValidatorFn } from "../type";
/**
 * maxDateValidator
 *
 * Validates that a given date string is not after the maximum allowed date.
 * Config examples: '2099-12-31', 'today', '3_months_ago'
 */
export declare const maxDateValidator: ValidatorFn<string, string>;
