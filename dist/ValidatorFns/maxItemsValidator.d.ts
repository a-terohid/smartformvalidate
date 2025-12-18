import { ValidatorFn } from "../type";
/**
 * Validates that an array does not exceed the maximum number of items.
 * @param value The array to check
 * @param max Maximum allowed number of items
 */
export declare const maxItemsValidator: ValidatorFn<any[], number>;
