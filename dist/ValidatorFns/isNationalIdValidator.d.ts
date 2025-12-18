import { ValidatorFn } from "../type";
/**
 * isNationalIdValidator
 *
 * Description:
 * Validates a national ID (e.g., Iranian National ID) by length and check-digit algorithm.
 * Currently, only basic format (10 digits) is validated.
 *
 * RuleConfig: boolean - if true, validation is applied
 */
export declare const isNationalIdValidator: ValidatorFn;
