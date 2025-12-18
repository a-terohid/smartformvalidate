import { ValidatorFn } from "../type";
/**
 * Checks if a field has a value (not null, undefined, empty string, or empty array).
 * Config is a boolean indicating if the field is required.
 */
export declare const requiredValidator: ValidatorFn<any, boolean>;
