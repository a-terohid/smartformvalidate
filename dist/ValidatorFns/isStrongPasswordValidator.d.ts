import { ValidatorFn } from "../type";
/**
 * isStrongPasswordValidator
 *
 * Description:
 * Validates that a password meets minimum length and character type requirements.
 *
 * RuleConfig example:
 * {
 *   minLength: 8,
 *   requiredTypes: ['uppercase', 'lowercase', 'number', 'special']
 * }
 */
export declare const isStrongPasswordValidator: ValidatorFn;
