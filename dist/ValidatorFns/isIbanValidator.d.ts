import { ValidatorFn } from "../type";
/**
 * isIbanValidator
 *
 * Description:
 * Validates whether a given value is a syntactically correct IBAN (International Bank Account Number).
 * Performs basic format checks (country code + alphanumeric sequence) and removes spaces.
 *
 * RuleConfig: boolean (true to enable validation)
 */
export declare const isIbanValidator: ValidatorFn;
