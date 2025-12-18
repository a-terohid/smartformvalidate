import { ValidatorFn } from "../type";
/**
 * isValidBirthDateValidator
 *
 * Description:
 * Validates that a date is correctly formatted and optionally within age constraints.
 *
 * RuleConfig example:
 * { format?: string, maxAge?: number, minAge?: number }
 */
export declare const isValidBirthDateValidator: ValidatorFn<string, {
    format?: string;
    maxAge?: number;
    minAge?: number;
} | boolean>;
