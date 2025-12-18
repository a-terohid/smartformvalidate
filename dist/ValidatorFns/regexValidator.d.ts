import { ValidatorFn } from "../type";
/**
 * Checks if the string value matches the provided regular expression pattern.
 * Config is the RegExp object or a string pattern.
 */
export declare const regexValidator: ValidatorFn<string, RegExp | string>;
