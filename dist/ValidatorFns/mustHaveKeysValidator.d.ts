import { ValidatorFn } from "../type";
/**
 * mustHaveKeysValidator
 *
 * Description:
 * Ensures that an object contains all specified required keys.
 *
 * RuleConfig: string[] - list of required key names
 */
export declare const mustHaveKeysValidator: ValidatorFn<object, string[]>;
