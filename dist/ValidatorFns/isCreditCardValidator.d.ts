import { ValidatorFn } from "../type";
/**
 * isCreditCardValidator
 *
 * Description:
 * Validates whether a given value is a credit/debit card number.
 * Performs basic length check (13–19 digits) and prepares for Luhn algorithm validation.
 *
 * RuleConfig: boolean (true to enable validation)
 */
export declare const isCreditCardValidator: ValidatorFn;
