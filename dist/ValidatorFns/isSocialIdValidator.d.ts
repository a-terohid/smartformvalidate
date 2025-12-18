import { ValidatorFn } from "../type";
/**
 * isSocialIdValidator
 *
 * Description:
 * Validates that a social media username contains only letters, numbers, underscores, or periods.
 * Can enforce minimum and maximum length.
 *
 * RuleConfig:
 * - boolean: if true, validation is applied
 * - object: { minLength?: number, maxLength?: number }
 */
export declare const isSocialIdValidator: ValidatorFn;
