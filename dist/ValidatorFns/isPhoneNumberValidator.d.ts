import { ValidatorFn } from "../type";
/**
 * isPhoneNumberValidator
 *
 * Description:
 * Validates that the value resembles a valid phone number.
 * Removes non-numeric characters (except '+') and checks numeric format and length.
 *
 * RuleConfig:
 * - boolean: if true, validation is applied
 * - object: { minLength?: number, maxLength?: number }
 */
export declare const isPhoneNumberValidator: ValidatorFn;
