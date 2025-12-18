import { ValidatorFn } from "../type";
/**
 * isObjectValidator
 *
 * Description:
 * Validates that the provided value is a plain object.
 * Excludes null, undefined, and arrays.
 *
 * RuleConfig: boolean - if true, the validation is applied
 */
export declare const isObjectValidator: ValidatorFn<any, boolean>;
