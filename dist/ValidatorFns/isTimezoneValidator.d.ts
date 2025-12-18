import { ValidatorFn } from "../type";
/**
 * isTimezoneValidator
 *
 * Description:
 * Validates that a given value is a proper IANA timezone string.
 *
 * Soft / Normal / Strict:
 * - Applied if ruleConfig is true
 * - Must be a string in the format "Continent/City" or "Region/City"
 *   Examples: "Asia/Tehran", "America/New_York", "Europe/London"
 * - Maximum length: 50 characters
 */
export declare const isTimezoneValidator: ValidatorFn;
